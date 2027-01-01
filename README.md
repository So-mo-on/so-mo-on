# My portfolio website

https://so-mo-on.net/

**To change text on the site, edit `data.py`.** You rarely need any other file.

## Where to change things

| I want to change... | Go to |
|---|---|
| Name, headline or summary | `data.py`: `NAME`, `TAGLINE`, `ABOUT` |
| Email, LinkedIn or GitHub links | `data.py`: `CONTACT` |
| Jobs | `data.py`: `WORK_EXPERIENCES` |
| Research experience | `data.py`: `PROJECTS` |
| Education | `data.py`: `EDUCATION` |
| Presentations | `data.py`: `PRESENTATIONS` |
| Skills | `data.py`: `SKILLS` |
| Articles on the Writing page | `data.py`: `PAPERS`, `WRITING_INTRO` |
| Section titles or their order | `templates/index.html` |
| Colours, fonts, menu or footer | `templates/base.html` |
| The SymptoNet page | `templates/analytics.html` |

## Files and folders

- `data.py`: all the text on the site
- `build.py`: turns `data.py` and `templates/` into the finished web pages
- `requirements.txt`: what `build.py` needs (only Jinja2)
- `wrangler.jsonc`: tells Cloudflare which folder to publish
- `templates/`: the layout and design of each page
- `static/`: the SymptoNet search and its data
- `public/`: the finished pages. Made by `build.py`, so don't edit it: changes there are lost.

## See changes before publishing

In this folder, run:

    python3 build.py serve

Then open http://localhost:8080. After saving a file, refresh the page.

## Editing tips

- Keep the quote marks and the comma at the end of each line in `data.py`.
- Use a code editor such as Visual Studio Code, or the pencil button on GitHub. TextEdit can damage these files.
