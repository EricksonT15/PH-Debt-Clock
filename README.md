# PH-Debt-Clock
Philippine public debt dashboard, analytics, and machine learning forecasting


## Running PH Debt Clock Locally

### Requirements

- Python 3.14 or compatible Python 3 version
- Web browser
- Internet connection for Chart.js

### 1. Set up the Python environment

Open a terminal in the project root directory.

Create a virtual environment:

```powershell
python -m venv .venv
```

Install the dependencies:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Activating the virtual environment is optional.

### 2. Start the website

From the project root, run:

```powershell
.\.venv\Scripts\python.exe -m http.server 8000
```

Open the website at:

http://localhost:8000

Leave the terminal running while using the website.

To stop the server, press Ctrl + C.


### 3. Rebuild the datasets (when necessary)

Download the latest National Government Outstanding Debt
Excel workbook from the Bureau of the Treasury and save
it in `data/raw/`.

Preserve previous source workbooks for reproducibility.

Generate the recent-period debt dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_debt_history.py data/raw/NG-Debt-web_Sept2026.xlsx
```

Generate the complete historical debt dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_historical_debt.py data/raw/NG-Debt-web_Sept2026.xlsx
```

The scripts accept the Treasury workbook filename as a
command-line argument.

Processed CSV and JSON files are written to
`data/processed/`.

Current dataset coverage:

- Recent dataset: April–September 2026 (6 observations).
- Historical dataset: January 1993–September 2026
  (405 monthly observations).
- Latest official debt: PHP 19,660,294,300,000.
- Latest reporting date: September 30, 2026.

For subsequent 2026 data releases, replace the workbook
filename in both commands.

### 4. Data and methodology notes

- Official debt data comes from the Bureau of the Treasury.
- Population data comes from the Philippine Statistics
  Authority, using the July 1, 2024 census population
  of 112,729,484.
- The estimated live debt counter is a modeled
  extrapolation, not an official real-time government
  debt balance.
- The estimated debt increase uses the average change
  between the first and last observations of the recent
  six-observation dataset.
- The interactive historical chart uses the full
  dataset of 405 monthly observations from January 1993
  through September 2026.
- Users can explore 1-year, 5-year, 10-year, and
  all-history reporting periods.
- Published official debt totals are preserved.
- Documented component rounding differences are
  retained in the historical dataset metadata.
- Historical data is available for economic analysis
  and future machine-learning forecasting.

### 5. Current pipeline limitations

- Treasury workbooks are downloaded manually.
- The current extractor supports 2026 workbooks.
- Automatic year transitions and cross-year rolling
  estimation windows are planned improvements.
- Population estimation and machine-learning debt
  forecasting have not yet been implemented.



### Troubleshooting

**Terminal appears stuck:** This is normal while the HTTP server
is running. Open http://localhost:8000 in your browser.

**Port 8000 is occupied:** Stop the existing server or start
another server using port 8001.

**PowerShell blocks virtual environment activation:** Use the
`.venv\Scripts\python.exe` commands above without activation.

**Charts do not appear:** Check your internet connection,
browser Developer Tools Console, and processed JSON files.
