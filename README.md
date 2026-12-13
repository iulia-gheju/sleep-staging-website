# Sleep Signals

[Visit the study website](https://iulia-gheju.github.io/sleep-staging-website/) · [R analysis repository](https://github.com/iulia-gheju/sleep-staging-scripts)

Iulia Maria Gheju, West University of Timișoara

This Quarto website reports a bibliometric investigation of 144 sleep-staging publications from 2015–2024. The five pages present the annual trend, quantitative findings, Scopus search and selection flow, eight study comparisons, and replication instructions.

## Preview and publish

Install [Quarto](https://quarto.org/docs/get-started/). The site was tested with Quarto CLI 1.11.9. From this directory run:

```sh
quarto preview
```

To build the static version, run `quarto render`. The output is in `_site/`. The GitHub Actions workflow renders and publishes the website after a push to main. Under Settings → Pages, use GitHub Actions as the source.

## Data provenance

The [analysis snapshot](https://github.com/iulia-gheju/sleep-staging-scripts/tree/a891604bee665eb86024db239d88f3aba8eedb5f) was run in R 4.5.0 with the four archived Scopus exports. The [replication guide](https://github.com/iulia-gheju/sleep-staging-scripts/blob/main/docs/reproduce.md) documents the CSV requirements. All 70 record-level checks matched. The public route provides 45 checks from summary data.

The four CSVs in `data/` are aggregate files from `output/exports/`. The interactive chart reads annual.csv; the written analysis is a fixed snapshot. When updating, check the selection audit and review the narrative, table values and chart captions before publication. Do not copy raw Scopus data into the website.

The signal illustration is a schematic drawn for this site and contains no participant data. The review does not report new classifier performance.
