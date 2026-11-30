
# PH Debt Clock — Development Roadmap

Last updated: November 30, 2026

## Project Vision

Develop an independent Philippine economic analytics
platform using official government datasets,
transparent statistical methodologies, interactive
visualizations, and machine learning.

The project also serves as a practical AI and
machine learning engineering portfolio.

## Development Principles

- Data accuracy before visual presentation.
- Official and traceable data sources.
- Reproducible data-processing pipelines.
- Transparent statistical methodology.
- Political neutrality and independence.
- Accessible and responsive design.
- Security and reliability.
- Incremental development and testing.
- Statistical baselines before complex ML models.
- No look-ahead bias or data leakage.

## Phase 1 — Project Foundation

Status: Complete

| Version | Milestone |
|---|---|
| V0.1-V0.5 | Initial dashboard development |
| V0.6 | Dashboard animation and interaction |
| V0.7 | Dynamic data loading and validation |
| V0.8 | Complete historical debt dataset |
| V0.8.2 | September 2026 data refresh |
| V0.9.1 | Website structure and navigation |
| V0.9.2 | Eclipse Orange design system |
| V0.9.3 | Solar Horizon and mechanical counter |
| V0.9.4 | Bento Grid and analytical charts |
| V0.9.5 | Accessibility and performance |

## Phase 2 — Public Launch

### V1.0 — Public Website

Status: Production validated

- [x] Official Fiscal Clock branding
- [x] Responsive website redesign
- [x] Historical debt visualization
- [x] Domestic and external debt composition
- [x] Presidential administration markers
- [x] Accessibility improvements
- [x] Self-hosted dependencies
- [x] Content Security Policy
- [x] Preliminary security audits
- [x] Official data source attribution
- [x] GitHub Pages deployment
- [x] HTTPS verification
- [x] Social sharing preview verification
- [x] Production regression testing
- [x] Production Lighthouse benchmarks
- [x] Official GitHub release v1.0.0

Production website:
https://ericksont15.github.io/PH-Debt-Clock/

### Production Benchmarks

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Recorded November 30, 2026.

## Phase 3 — Data Engineering

### V1.1 — Data Engineering and Automation

Status: Next development phase

- [ ] Review latest Treasury debt release
- [ ] Establish repeatable monthly update workflow
- [ ] Improve source workbook extraction
- [ ] Support automatic year transitions
- [ ] Support cross-year rolling estimation windows
- [ ] Automate dataset validation
- [ ] Generate data quality reports
- [ ] Maintain dataset provenance
- [ ] Add dataset freshness indicators
- [ ] Create automated processing tests
- [ ] Evaluate GitHub Actions automation
- [ ] Establish a formal data dictionary

Expected deliverable:

A reliable and reproducible economic data pipeline
with documented validation and update procedures.

## Phase 4 — Economic Analytics

### V1.2 — Economic Indicators

Status: Planned

Potential datasets:

- [ ] Gross domestic product
- [ ] Inflation
- [ ] Population
- [ ] Policy interest rates
- [ ] Foreign exchange rates
- [ ] Unemployment
- [ ] International reserves

Potential official sources:

- Bureau of the Treasury
- Philippine Statistics Authority
- Bangko Sentral ng Pilipinas
- Department of Budget and Management

Data availability, frequency, historical coverage,
publication dates, revisions, and redistribution
terms must be reviewed before integration.

### V1.3 — Fiscal Analytics

Status: Planned

- [ ] Debt-to-GDP ratio
- [ ] Government revenue
- [ ] Government expenditure
- [ ] Fiscal deficit and surplus
- [ ] Debt servicing
- [ ] Interest payments
- [ ] Annual debt growth
- [ ] Real and nominal debt analysis
- [ ] Debt sustainability indicators

## Phase 5 — Data Science

### V1.4 — Exploratory Data Analysis

Status: Planned

- [ ] Establish Python analysis environment
- [ ] Create Jupyter notebooks
- [ ] Inspect missing values
- [ ] Analyze distributions
- [ ] Identify trends and seasonality
- [ ] Analyze monthly and annual debt growth
- [ ] Investigate economic relationships
- [ ] Analyze structural changes
- [ ] Document data quality findings
- [ ] Publish reproducible EDA notebooks

Potential tools:

- Pandas
- NumPy
- Matplotlib
- Jupyter Notebook

### V1.5 — Statistical Forecasting

Status: Planned

- [ ] Define forecast objectives and horizons
- [ ] Establish chronological data splits
- [ ] Implement naive forecasting baseline
- [ ] Implement trend-based forecasting
- [ ] Evaluate linear regression
- [ ] Evaluate suitable time-series models
- [ ] Implement rolling-origin validation
- [ ] Evaluate MAE and RMSE
- [ ] Estimate forecast uncertainty
- [ ] Document model limitations

Expected deliverable:

A reproducible statistical forecasting baseline
against which future ML models can be evaluated.

## Phase 6 — Machine Learning

### V1.6 — Machine Learning Forecasting

Status: Planned

- [ ] Define prediction targets
- [ ] Create lag features
- [ ] Create rolling statistical features
- [ ] Evaluate economic predictor variables
- [ ] Prevent data leakage
- [ ] Train interpretable ML models
- [ ] Compare model performance
- [ ] Perform chronological validation
- [ ] Evaluate feature importance
- [ ] Document experiments
- [ ] Compare ML results against statistical baselines

Candidate models:

- Linear and regularized regression
- Random Forest
- Gradient boosting
- XGBoost

Final model selection will depend on data availability,
forecast objectives, and validation results.

Complex models will only be adopted if they demonstrate
meaningful improvements over simpler baselines.

### V1.7 — AI Lab

Status: Planned

- [ ] Interactive forecasting dashboard
- [ ] Historical versus predicted values
- [ ] Forecast uncertainty intervals
- [ ] Model performance comparison
- [ ] Model interpretation
- [ ] Forecast assumptions
- [ ] Model limitations and disclaimers
- [ ] Model version tracking

All predictions must be clearly distinguished
from official government debt statistics.

## Phase 7 — Economic Intelligence Platform

### V2.0 — Integrated Economic Analytics

Status: Long-term objective

- [ ] Integrated economic indicator dashboard
- [ ] Integrated fiscal analytics
- [ ] Automated data pipelines
- [ ] Reproducible forecasting experiments
- [ ] Model monitoring
- [ ] Open Data portal
- [ ] Downloadable datasets where permitted
- [ ] Economic scenario analysis
- [ ] Public methodology documentation

## Planned Website Modules

| Module | Status |
|---|---|
| Overview | Complete |
| Debt Analytics | Complete |
| Methodology | Complete |
| Sources | Complete |
| Economy | Planned |
| Fiscal Analytics | Planned |
| AI Lab | Planned |
| Open Data | Planned |
| About | Planned |

## Technical Debt and Backlog

- [ ] Comprehensive repository secret scanning
- [ ] Git history security inspection
- [ ] Third-party dataset redistribution review
- [ ] Firefox compatibility testing
- [ ] Full assistive technology testing
- [ ] Automated regression testing
- [ ] Vendor dependency integrity verification
- [ ] Automated dependency security monitoring
- [ ] Population reference update methodology
- [ ] Custom domain evaluation
- [ ] Production monitoring

## Scope Management

Major visual redesigns are not a priority after V1.0.

Future website improvements should primarily support
economic analytics, accessibility, reliability,
data transparency, and machine learning.

Custom domain registration is optional and does not
block economic analytics development.

## Documentation

- README.md: Public project introduction
- CHANGELOG.md: Historical development record
- docs/ROADMAP.md: Future development direction
- docs/BRAND_GUIDELINES.md: Approved visual identity
- docs/LLM_Context.md: AI-assisted development continuity

## Roadmap Maintenance

Review this roadmap after significant development
milestones.

Future version numbers, model choices, and feature
assignments are provisional and may change based
on research findings and development priorities.

No fixed release dates are assigned to future phases.
