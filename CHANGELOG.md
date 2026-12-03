
# Changelog

All notable changes to PH Debt Clock are documented
in this file.

## [1.0.2] - 2026-12-03

### Added

- Cloudflare Web Analytics integration.
- Website traffic and performance monitoring.
- Cookie-free analytics privacy disclosure.
- Cloudflare Privacy Policy link.
- Critical Geist and Geist Mono font preloading.

### Improved

- Mobile layout stability.
- Initial hero disclaimer rendering.
- Mobile debt metric presentation.
- Footer link readability.
- Content Security Policy compatibility with analytics.

### Performance Investigation

- Initial production mobile Lighthouse score: 87.
- Brave Shields ON tests: 87, 87, 87.
- Brave Shields OFF tests: 87, 87, 87.
- No observed performance score difference.
- Performance profiling identified web fonts
  as a contributor to layout shifts.
- Optimized localhost performance median: 89.
- Best recorded localhost CLS: 0.004.
- Optimized production mobile performance: 96.

### Verified

- Local analytics regression: 10/10 passed.
- Initial production validation: 10/10 passed.
- Mobile optimization regression: 10/10 passed.
- Final production regression: 8/8 passed.
- Combined reported tests: 38/38 passed.
- Successful Cloudflare script loading: HTTP 200.
- Successful analytics reporting: HTTP 204.
- Actual website visits recorded in Cloudflare.
- Website functionality with analytics blocked.
- Existing debt calculations and datasets preserved.

### Production Deployment

- Merged Pull Request #5: Cloudflare integration.
- Analytics merge commit: 6a8f642.
- Merged Pull Request #6: mobile optimization.
- Optimization merge commit: 2bed1dd.
- Successfully deployed through GitHub Pages.

### Production Lighthouse Benchmarks

Recorded on December 3, 2026.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 96 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

### Known Limitations

- Browser privacy controls may block analytics.
- Analytics introduces an external JavaScript dependency.
- Localhost analytics reporting encountered CORS errors.
- Final production CLS, TBT and Speed Index
  were not recorded.
- Extended OBS and YouTube livestream testing
  remains pending.
- Existing government data limitations remain unchanged.

### Next Development Priorities

- OBS and YouTube livestream testing.
- Dedicated 16:9 livestream mode.
- V1.1 Data Engineering and Automation.

## [1.0.1] - 2026-12-03

### Added

- Estimated live debt per citizen counter.
- Two-decimal precision for per-citizen estimates.
- Responsive placement opposite the estimated
  national debt increase.

### Improved

- Synchronized national and per-citizen counters.
- Livestream suitability of the hero section.
- Methodology and population reference disclosure.
- Unavailable-data handling for the new counter.

### Verified

- Local functional tests: 12/12 passed.
- Reliability tests: 5/5 passed.
- Production validation: 11/11 passed.
- Mathematical and visual verification.
- Reduced-motion accessibility.
- Data failure and recovery.
- Preservation of existing datasets and dependencies.

### Production Deployment

- Successfully merged Pull Request #4.
- Merge commit: 44c0b9a.
- Successfully deployed through GitHub Pages.

### Production Lighthouse Benchmarks

Recorded on December 3, 2026.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

### Known Limitations

- Extended OBS and YouTube livestream operation
  remains untested.
- Dedicated livestream mode remains proposed.
- Website visitor analytics remains pending.
- GitHub Pages workflow produced a non-blocking
  Node.js 20 deprecation warning.
- Existing V1.0.0 data limitations remain unchanged.

## [1.0.0] - 2026-11-30

### Added
- Official Fiscal Clock brand identity.
- Custom SVG logos and browser favicon.
- Application icon and social sharing image.
- Permanent brand guidelines.
- Open Graph and social sharing metadata.
- Direct links to official government data sources.
- Independent project disclaimer.
- Content Security Policy (CSP).
- Project-specific Git exclusion rules.
- Python dependency vulnerability scanning.
- Microsoft Edge regression testing.
- Project changelog.

### Changed
- Updated website branding and typography presentation.
- Redesigned footer and source attribution.
- Updated README and project documentation.
- Prepared website resources for GitHub Pages hosting.

### Fixed
- Duplicate social sharing metadata.
- Open Graph and Twitter metadata placement
  inside the HTML head section.

### Verified
- Microsoft Edge regression tests: 14/14 passed.
- Brave dashboard functionality.
- Desktop and mobile responsive layouts.
- Local Content Security Policy compatibility.
- Python dependency audit: no known vulnerabilities found.
- Preliminary repository secret inspection.
- Preservation of existing debt datasets and calculations.
- Relative resource paths for repository-based hosting.

### Production Deployment

- Successfully merged Pull Request #3 into main.
- Successfully deployed through GitHub Pages.
- HTTPS connection verified.
- Facebook Open Graph link preview verified.
- Brave production regression: 13/13 passed.
- iPhone Safari production regression: 14/14 passed.
- Mobile portrait and landscape layouts verified.
- Mobile touch interactions verified.

Live website:
https://ericksont15.github.io/PH-Debt-Clock/

### Production Lighthouse Benchmarks

Recorded on November 30, 2026.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Benchmarks were recorded with browser extensions
disabled to minimize external interference.

### Known Limitations

- Firefox compatibility remains untested.
- Comprehensive security and Git history scanning
  remain pending.
- Government dataset redistribution terms require
  further review.
- Government data updates remain manual.
- Machine learning forecasting has not yet
  been implemented.
- Live debt figures are statistical estimates,
  not official real-time balances.

### Next Development Phase

V1.1 - Data Engineering and Automation

The next development phase will prioritize
reproducible data processing, automated validation,
monthly dataset updates, and preparation for
economic analytics and machine learning.

## [0.9.5] - 2026-11-29

### Added
- Live debt counter pause and resume controls.
- Accessible debt counter descriptions.
- Accessible chart descriptions.
- Keyboard focus indicators.
- Dataset failure notifications.
- Local Chart.js and Geist font dependencies.
- Third-party license documentation.

### Improved
- Reduced-motion accessibility.
- Background-tab rendering efficiency.
- Cursor animation performance.
- Deferred JavaScript loading.
- Search engine metadata.
- Offline dashboard reliability.
- Dataset failure handling.

### Performance
- Desktop Lighthouse performance: 100.
- Mobile Lighthouse performance: 94.
- Accessibility: 100.
- Best Practices: 100.
- SEO: 100.

Benchmarks were recorded locally and are not
production measurements.

## [0.9.4] - 2026-11-29

### Added
- Responsive Bento Grid analytics layout.
- Presidential administration transition markers.
- Administration visibility toggle.
- Historical administration context.
- Debt composition center label.
- Dynamic debt composition percentages.
- Proportional debt composition bar.
- Latest historical debt point indicator.

### Improved
- Historical chart presentation.
- Desktop and mobile chart layouts.
- Analytical readability.
- Chart typography.

## [0.9.3] - 2026-11-28

### Added
- Solar Horizon animation.
- Mechanical debt counter improvements.
- Seamless rolling digit transitions.

### Improved
- Live counter rendering.
- Reduced-motion behavior.
- Visual consistency.

## [0.9.2] - 2026-11-28

### Added
- Eclipse Orange design system.
- Standardized color palette.
- Dark economic analytics interface.

### Improved
- CSS organization.
- Typography hierarchy.
- Dashboard visual consistency.
- Responsive layouts.

### Removed
- Unused legacy styling.

## [0.9.1] - 2026-11-28

### Added
- Website navigation structure.
- Overview section.
- Debt Analytics section.
- Methodology section.
- Sources section.

### Changed
- Website architecture in preparation for V1.0.

## [0.8.2] - 2026-11-28

### Added
- September 2026 Treasury debt dataset.
- Command-line workbook selection for data processing.
- Historical dataset rounding exception metadata.

### Updated
- Official debt baseline: PHP 19,660,294,300,000.
- Domestic debt: PHP 13,248,308,300,000.
- External debt: PHP 6,411,986,000,000.
- Historical observations: 405 months.
- Historical coverage: January 1993 to September 2026.

### Data Integrity
- Preserved official published debt totals.
- Documented January 2014 component rounding difference.
- Updated recent and complete CSV and JSON datasets.

## [0.8]

### Added
- Complete historical debt dataset.
- Initial 402 monthly observations.
- Historical coverage from January 1993 to June 2026.
- Interactive historical period selection.
- One-year, five-year, ten-year, and all-history views.
- Historical data-processing pipeline.

## [0.7]

### Added
- JSON-based debt data loading.
- Dynamic official debt statistics.
- Reporting date information.
- Dataset validation.
- Transparent estimation methodology.

### Improved
- Separation of data and presentation logic.
- Data-driven dashboard calculations.

## [0.6]

### Added
- Mechanical odometer.
- Cursor-reactive background glow.
- Chart entrance animations.
- Interactive hover effects.

### Improved
- Dashboard motion and visual presentation.

## [0.1 - 0.5]

### Initial Development
- Project initialization.
- HTML website structure.
- CSS dashboard styling.
- JavaScript debt counter.
- Chart.js integration.
- Initial debt visualization.
- Progressive dashboard improvements.

---

PH Debt Clock is an independent educational
and economic analytics project.
