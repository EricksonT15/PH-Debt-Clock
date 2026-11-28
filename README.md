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

Generate the current-year debt dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_debt_history.py
```

Generate the complete historical debt dataset:

```powershell
.\.venv\Scripts\python.exe scripts\build_historical_debt.py
```

The scripts read the official Bureau of the Treasury Excel files
from `data/raw/` and create processed CSV and JSON files in
`data/processed/`.

The historical dataset currently covers January 1993–June 2026.

### 4. Data and methodology notes

- Official debt data comes from the Bureau of the Treasury.
- Population data comes from the Philippine Statistics Authority.
- The estimated live debt counter is a modeled extrapolation,
  not an official real-time government debt balance.
- The website currently uses the recent-period processed JSON
  for its dashboard. The full historical dataset is maintained
  separately for economic analysis and future forecasting.

### Troubleshooting

**Terminal appears stuck:** This is normal while the HTTP server
is running. Open http://localhost:8000 in your browser.

**Port 8000 is occupied:** Stop the existing server or start
another server using port 8001.

**PowerShell blocks virtual environment activation:** Use the
`.venv\Scripts\python.exe` commands above without activation.

**Charts do not appear:** Check your internet connection,
browser Developer Tools Console, and processed JSON files.
