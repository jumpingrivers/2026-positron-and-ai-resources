# Agents.md

## Project Overview

This is a TidyTuesday project directory for weekly data visualization challenges.
TidyTuesday is a weekly social data project focused on using R to explore and visualize datasets.

## Project Context

The primary goal is to create compelling, publication-ready data visualizations using R.
- Explore and understand the dataset (`tuesdata`)
- Suggest 3-5 visualization ideas
- Create visualizations using R
- Refine to publication-ready quality with clear titles, appropriate colors, clean styling, and annotations
- Use UK English for all labels and legends

Target skill level: Advanced R users

## Data Background

<!-- Update now -->

## Development Commands

### R Environment
- Install tidytuesday data: `install.packages("tidytuesdayR")`. This should already be installed.
- Load weekly data:
```r
    tuesdata = tidytuesdayR::tt_load('20XX-YY-ZZ')
```
- Common packages: tidyverse, ggplot2, scales, patchwork


## Code Architecture

This is a flat directory structure for individual TidyTuesday submissions. Expected files:
- `context.md`: Project requirements and approach
- `notes.md`: Development notes and time tracking
- R scripts (`.R`): Data exploration and visualization code
- Output files: Generated plots (`.png`, `.pdf`)

## Coding Conventions

- **Always use `=` for assignment in R code**, not `<-`

## Story Telling
- I want to provide an image that tells a story and is themed

## Important Notes

- Always analyze data before suggesting visualizations
- Follow UK English conventions in all text outputs
- Aim for publication-ready quality: clear titles, appropriate colour schemes, professional styling
- Consider the story the data tells when suggesting visualizations
