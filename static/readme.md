# static

Files used by the SymptoNet page.

- `symptonet.js`: the search. Finds a disease and the diseases connected to it.
- `nodes.csv`: the list of diseases, each with a number (`Id`, `Label`)
- `edges.csv`: which diseases are connected, and how strongly (`Source`, `Target`, `Weight`)

The numbers in `edges.csv` start at 1, but those in `nodes.csv` start at 0. The search corrects for this, so don't renumber only one of them.

To change how the page looks, edit `templates/analytics.html`.
