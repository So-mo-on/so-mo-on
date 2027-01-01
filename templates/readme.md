# templates

The layout and design of each page. The text comes from `data.py`, in the main folder.

- `base.html`: shared by every page. **Colours and fonts** (at the top, under `:root`), **menu** and **footer**.
- `index.html`: the home page. **Section titles and their order.**
- `analytics.html`: the SymptoNet page, at `/symptonet`. It is not in the menu, but the CV links to it, so keep it.
- `writing.html`: the Writing page, at `/writing`. It is not in the menu.
- `404.html`: shown when a page doesn't exist.

Keep anything inside `{{ }}` or `{% %}` as it is: that is where the text from `data.py` goes.
