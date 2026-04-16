# Assignment 4 – Brushing and Linking

## Live Visualization Link
(Add your GitHub Pages link here after enabling Pages)

Example:
https://yourusername.github.io/a4OPTIONAL-linkedviews/

---

## Description

This project presents an interactive data visualization using the Teen Mental Health dataset. It consists of two linked views:

1. A scatterplot showing the relationship between sleep hours and stress level.
2. A bar chart showing the distribution of depression labels.

The goal of this visualization is to help users explore how sleep and stress relate to depression using interactive techniques.

---

## Interaction Features

- **Brushing (Scatterplot → Bar Chart):**
  Users can drag a selection box over the scatterplot to select a subset of points. The bar chart updates dynamically to show depression counts only for the selected data.

- **Linking (Bar Chart → Scatterplot):**
  Clicking on a bar (Depression / No Depression) highlights the corresponding data points in the scatterplot.

- **Reset Button:**
  Clears all selections and returns both charts to their original state.

---

## Screenshot

(Add a screenshot of your final visualization here)

---

## Technical Achievements

- Implemented interactive visualization using D3.js
- Used `d3.brush()` for brushing interaction
- Used dynamic data filtering to update linked views
- Created two coordinated views with bidirectional interaction
- Managed scales, axes, and SVG elements manually

---

## Design Decisions

- A scatterplot was used to visualize the relationship between two continuous variables (sleep hours and stress level).
- A bar chart was used to summarize categorical data (depression label).
- Color encoding was used to differentiate gender (male vs female).
- Brushing and linking were implemented to allow intuitive data exploration.
- Fixed y-axis scale in the bar chart to make changes clearly visible.

---

## Dataset

Teen Mental Health Dataset  
(Source: Public dataset used for academic purposes)

---

## Author

Your Name: (Replace with your name)
GitHub Username: (Replace with your GitHub username)