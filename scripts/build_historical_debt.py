"""Build the full Philippine National Government debt history (1993–2026).

Run from the repository root:
    .\\.venv\\Scripts\\python.exe scripts\\build_historical_debt.py

Inputs (unchanged):
    data/raw/OSDEBT_1993-2025.xlsx
    data/raw/NG-Debt-web_June2026.xlsx
    scripts/build_debt_history.py  (reuses the validated 2026 extractor)

Outputs (separate from the V0.7 website dataset):
    data/processed/ph_debt_history_full.csv
    data/processed/ph_debt_history_full.json

Requires openpyxl 3.1.5.  No data are estimated or interpolated.
"""

import argparse
import calendar
import csv
import json
from collections import defaultdict
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

from openpyxl import load_workbook
from build_debt_history import extract_records as extract_2026_records

ROOT = Path(__file__).resolve().parent.parent
HISTORICAL = ROOT / "data" / "raw" / "OSDEBT_1993-2025.xlsx"
DEST = ROOT / "data" / "processed"
MILLION = Decimal("1000000")
ROUNDING_TOLERANCE_PHP = 1_000_000
FIELDS = [
    "month", "date", "domestic_debt_php", "external_debt_php", "total_debt_php"
]

MONTH_NAMES = {
    "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5,
    "jun": 6, "june": 6, "jul": 7, "july": 7, "aug": 8,
    "sep": 9, "sept": 9, "oct": 10, "nov": 11, "dec": 12,
}


def row_label(row):
    """Labels may span A:E; ignore numeric values in those columns."""
    text = "".join(value for value in row[:5] if isinstance(value, str))
    return "".join(char for char in text.lower() if char.isalnum())


def pesos_from_millions(number, description):
    if isinstance(number, bool) or not isinstance(number, (int, float, Decimal)):
        raise ValueError(f"Non-numeric source value for {description}: {number!r}")
    amount = (Decimal(str(number)) * MILLION).quantize(
        Decimal("1"), rounding=ROUND_HALF_UP
    )
    return int(amount)


def select_sheet(workbook, year):
    # The 2013 primary sheet has trailing whitespace. Supplemental '(2)'
    # sheets refer to *guaranteed/contingent* debt and must be excluded.
    matches = [name for name in workbook.sheetnames if name.strip() == str(year)]
    if len(matches) != 1:
        raise ValueError(f"Expected one outstanding-debt sheet for {year}: {matches}")
    return workbook[matches[0]]


def extract_historical_records():
    if not HISTORICAL.is_file():
        raise FileNotFoundError(f"Historical Treasury workbook missing: {HISTORICAL}")

    workbook = load_workbook(HISTORICAL, read_only=True, data_only=True)
    records = []
    provenance = []
    rounding_exceptions = []
    try:
        for year in range(1993, 2026):
            sheet = select_sheet(workbook, year)
            # Only 24 columns and 65 rows are needed even in older layouts.
            rows = list(sheet.iter_rows(
                min_row=1, max_row=65, min_col=1, max_col=26,
                values_only=True,
            ))

            title = str(rows[0][0] or "").strip().lower()
            units = str(rows[2][0] or "").lower()
            if not (title.startswith("national government outstanding") and "debt" in title):
                raise ValueError(f"Unexpected title in sheet {sheet.title!r}: {title!r}")
            if "million pesos" not in units:
                raise ValueError(f"Unexpected units in sheet {sheet.title!r}: {units!r}")

            labels = {}
            for row_index, row in enumerate(rows):
                label = row_label(row)
                if label == "total":
                    labels["total"] = row_index
                elif label in ("domesticdebt", "idomesticdebt"):
                    labels["domestic"] = row_index
                elif label in ("externaldebt", "iiexternaldebt"):
                    labels["external"] = row_index
            if set(labels) != {"domestic", "external", "total"}:
                raise ValueError(f"Missing summary rows in {sheet.title!r}: {labels}")

            header_columns = defaultdict(list)
            for col, heading in enumerate(rows[4]):
                if isinstance(heading, str):
                    month = MONTH_NAMES.get(heading.strip().lower().replace(".", ""))
                    if month:
                        header_columns[month].append(col)

            for month in range(1, 13):
                # Older sheets repeat Jul-Dec columns. Some earlier columns
                # contain stale values, zero placeholders, or broken formulas.
                # Select the RIGHTMOST column with all THREE positive debt
                # values that reconcile within the published rounding note.
                candidates = []
                for col in header_columns[month]:
                    raw = {key: rows[index][col] for key, index in labels.items()}
                    if not all(
                        isinstance(value, (int, float, Decimal))
                        and not isinstance(value, bool) and value > 0
                        for value in raw.values()
                    ):
                        continue
                    amounts = {
                        key: pesos_from_millions(value, f"{year}-{month:02} {key}")
                        for key, value in raw.items()
                    }
                    difference = amounts["domestic"] + amounts["external"] - amounts["total"]
                    if abs(difference) <= ROUNDING_TOLERANCE_PHP:
                        candidates.append((col, amounts, difference))

                if not candidates:
                    raise ValueError(
                        f"No complete/reconciling data for {year}-{month:02} "
                        f"in {sheet.title!r}. Candidate columns: {header_columns[month]}"
                    )
                col, amounts, difference = candidates[-1]
                as_of = date(year, month, calendar.monthrange(year, month)[1])
                record = {
                    "month": as_of.strftime("%Y-%m"),
                    "date": as_of.isoformat(),
                    "domestic_debt_php": amounts["domestic"],
                    "external_debt_php": amounts["external"],
                    "total_debt_php": amounts["total"],
                }
                records.append(record)
                provenance.append({
                    "month": record["month"], "sheet": sheet.title,
                    "column": col + 1,
                })
                if difference:
                    rounding_exceptions.append({
                        "month": record["month"],
                        "difference_php": difference,
                        "note": "Published component rounding; official total retained",
                    })
    finally:
        workbook.close()

    if len(records) != 396:
        raise ValueError(f"Expected 396 monthly historical records; found {len(records)}")
    return records, provenance, rounding_exceptions


def validate_continuity(records):

    latest_year = int(records[-1]["month"][:4])
    latest_month = int(records[-1]["month"][5:7])

    expected = [
        f"{year}-{month:02}"
        for year in range(1993, latest_year + 1)
        for month in range(1, 13)
        if year < latest_year or month <= latest_month
    ]

    actual = [record["month"] for record in records]
    if actual != expected:
        missing = sorted(set(expected) - set(actual))
        extra = sorted(set(actual) - set(expected))
        raise ValueError(f"Unexpected months or order. Missing: {missing}; extra: {extra}")
    for record in records:
        values = [record[key] for key in FIELDS[2:]]
        if not all(isinstance(value, int) and value >= 0 for value in values):
            raise ValueError(f"Invalid peso amounts in {record['month']}")
        if abs(sum(values[:2]) - values[2]) > ROUNDING_TOLERANCE_PHP:
            raise ValueError(f"Component mismatch in {record['month']}")


def main(source):

    source = Path(source)

    historical, provenance, exceptions = extract_historical_records()

    current = extract_2026_records(source)

    if not current or current[0]["month"] != "2026-01":
        raise ValueError("Expected records starting January 2026")

    records = historical + current
    validate_continuity(records)

    for record in current:

        difference = (
            record["domestic_debt_php"]
            + record["external_debt_php"]
            - record["total_debt_php"]
        )

        if difference != 0:
            exceptions.append({
                "month": record["month"],
                "difference_php": difference,
                "note": "Published component rounding; official total retained",
            })

    # Separate outputs: keep the V0.7 website's existing 2026-only JSON
    # untouched until we adapt its trend calculation for long history.
    DEST.mkdir(parents=True, exist_ok=True)
    csv_path = DEST / "ph_debt_history_full.csv"
    json_path = DEST / "ph_debt_history_full.json"
    payload = {
        "metadata": {
            "dataset": "Philippine National Government Outstanding Debt",
            "agency": "Bureau of the Treasury",
            "source_files": [HISTORICAL.name, source.name],
            "source_units": "million Philippine pesos",
            "output_units": "Philippine pesos",
            "coverage_start": records[0]["date"],
            "coverage_end": records[-1]["date"],
            "monthly_observations": len(records),
            "rounding_tolerance_php": ROUNDING_TOLERANCE_PHP,
            "rounding_exceptions": exceptions,
            "notes": (
                "Monthly debt snapshots, not real-time balances. Primary "
                "outstanding-debt sheets only; supplementary contingent/" 
                "guaranteed-debt sheets excluded. Repeated month headings "
                "resolved using rightmost positive reconciled source column. "
                "Published totals are preserved."
            ),
        },
        "records": records,
    }

    with csv_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(records)
    with json_path.open("w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, indent=2)
        handle.write("\n")

    print(f"PASS: processed {len(records)} months ({records[0]['month']} to {records[-1]['month']})")
    print(f"Historical: {len(historical)} months; 2026: {len(current)} months")
    print(f"Latest total: ₱{records[-1]['total_debt_php']:,}")
    print(f"Rounding exceptions: {len(exceptions)} (official totals preserved)")
    print(f"Wrote: {csv_path.relative_to(ROOT)}")
    print(f"Wrote: {json_path.relative_to(ROOT)}")
    print("Full historical debt dataset successfully updated.")


if __name__ == "__main__":

    parser = argparse.ArgumentParser(
        description="Build the full historical Philippine debt dataset"
    )

    parser.add_argument(
        "source",
        help="Path to the current Treasury Excel workbook"
    )

    args = parser.parse_args()

    main(args.source)