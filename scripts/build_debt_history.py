r"""Build PH Debt Clock's monthly dataset from the BTr June 2026 workbook.

Run from the repo root with:
    .\.venv\Scripts\python.exe scripts\build_debt_history.py

Requires: openpyxl>=3.1
Reads data/raw/NG-Debt-web_June2026.xlsx without modifying it.
Writes data/processed/ph_debt_history.csv and .json.
"""

import argparse
import calendar
import csv
import json
from datetime import date
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from pathlib import Path

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "data" / "raw" / "NG-Debt-web_June2026.xlsx"
DEST = ROOT / "data" / "processed"
SHEET_NAME = "2026"
MILLION = Decimal("1000000")
FIELDS = [
    "month",
    "date",
    "domestic_debt_php",
    "external_debt_php",
    "total_debt_php",
]


def row_label(sheet, row):
    """Normalize labels, including the workbook's spaced 'T O T A L'."""
    pieces = [sheet.cell(row=row, column=column).value for column in range(1, 6)]
    return "".join(str(piece) for piece in pieces if piece is not None).lower().replace(" ", "").replace(".", "")


def find_source_rows(sheet):
    found = {}
    for row in range(1, 50):
        label = row_label(sheet, row)
        if label == "idomesticdebt":
            found["domestic"] = row
        elif label == "iiexternaldebt":
            found["external"] = row
        elif label == "total":
            found["total"] = row
    if set(found) != {"domestic", "external", "total"}:
        raise ValueError(f"BTr workbook layout is different: source rows found = {found}")
    return found


def pesos_from_millions(value, description):
    """Convert published millions of pesos to whole PHP safely."""
    if isinstance(value, bool) or not isinstance(value, (int, float, Decimal)):
        raise ValueError(f"Missing/non-numeric value for {description}: {value!r}")
    try:
        result = (Decimal(str(value)) * MILLION).quantize(
            Decimal("1"), rounding=ROUND_HALF_UP
        )
    except InvalidOperation as error:
        raise ValueError(f"Invalid numeric value for {description}: {value!r}") from error
    return int(result)


def extract_records(source=SOURCE):
    source = Path(source)
    if not source.is_file():
        raise FileNotFoundError(f"Missing source workbook: {source}")

    workbook = load_workbook(source, read_only=True, data_only=True)
    try:
        if SHEET_NAME not in workbook.sheetnames:
            raise ValueError(f"Could not find sheet {SHEET_NAME!r}; available: {workbook.sheetnames}")
        sheet = workbook[SHEET_NAME]
        heading = str(sheet["A1"].value or "").lower()
        units = str(sheet["A3"].value or "").lower()
        if "outstanding debt" not in heading or "million pesos" not in units:
            raise ValueError("Unexpected source title/units; inspect the workbook before proceeding")

        rows = find_source_rows(sheet)
        months = {calendar.month_abbr[m]: m for m in range(1, 13)}
        records = []
        # On this BTr sheet, monthly headings are on row 5, starting in F.
        for column in range(6, 18):
            header = sheet.cell(row=5, column=column).value
            if header is None:
                break
            month_number = months.get(str(header).strip().title())
            if month_number is None:
                raise ValueError(f"Unexpected month heading at column {column}: {header!r}")
            if month_number != len(records) + 1:
                raise ValueError("Month headings are missing, duplicated, or out of order")

            as_of = date(2026, month_number, calendar.monthrange(2026, month_number)[1])
            values = {
                metric: pesos_from_millions(
                    sheet.cell(row=source_row, column=column).value,
                    f"{as_of.isoformat()} {metric}",
                )
                for metric, source_row in rows.items()
            }
            difference = values["domestic"] + values["external"] - values["total"]
            # BTr warns components may differ from totals due to published rounding.
            if abs(difference) > 1_000_000:
                raise ValueError(
                    f"Debt totals do not reconcile for {as_of}: difference ₱{difference:,}"
                )

            records.append(
                {
                    "month": as_of.strftime("%Y-%m"),
                    "date": as_of.isoformat(),
                    "domestic_debt_php": values["domestic"],
                    "external_debt_php": values["external"],
                    "total_debt_php": values["total"],
                }
            )
        if not records:
            raise ValueError("No month data found in the Treasury workbook")
        return records
    finally:
        workbook.close()


def main(source):
    source = Path(source)

    all_records = extract_records(source)

    records = all_records[-6:]
    DEST.mkdir(parents=True, exist_ok=True)

    csv_path = DEST / "ph_debt_history.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(records)

    payload = {
        "metadata": {
            "dataset": "Philippine National Government Outstanding Debt",
            "agency": "Bureau of the Treasury",
            "source_file": source.name,
            "source_sheet": SHEET_NAME,
            "source_table": "National Government Outstanding Debt",
            "source_units": "million Philippine pesos",
            "output_units": "Philippine pesos",
            "coverage_start": records[0]["date"],
            "coverage_end": records[-1]["date"],
            "notes": "Monthly reporting snapshots, not live balances. Domestic + external = total.",
        },
        "records": records,
    }
    json_path = DEST / "ph_debt_history.json"
    with json_path.open("w", encoding="utf-8") as file:
        json.dump(payload, file, ensure_ascii=False, indent=2)
        file.write("\n")

    print(f"PASS: processed {len(records)} months ({records[0]['month']} to {records[-1]['month']})")
    print(f"Latest total: ₱{records[-1]['total_debt_php']:,}")
    print(f"Wrote: {csv_path.relative_to(ROOT)}")
    print(f"Wrote: {json_path.relative_to(ROOT)}")


if __name__ == "__main__":

    parser = argparse.ArgumentParser(
        description="Build the recent Philippine debt dataset"
    )

    parser.add_argument(
        "source",
        help="Path to the Treasury Excel workbook"
    )

    args = parser.parse_args()

    main(args.source)
