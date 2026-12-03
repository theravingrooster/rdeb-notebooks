# RDEB Notebooks

A public tracker of Colab notebooks for [Ryan Kern](https://github.com/theravingrooster)'s RDEB analyses.

The write-ups and figures live on the main site, [RDEB Analytics](https://theravingrooster.github.io/rdeb-analytics/). This site is the running list of notebooks: what is done, what is next, and a link to open each one in Colab.

**Live site:** [https://theravingrooster.github.io/rdeb-notebooks/](https://theravingrooster.github.io/rdeb-notebooks/)

Public datasets only. No patient data or protected health information.

## How the site is built

GitHub Pages serves the static files in `docs/` from the `main` branch.

- `docs/index.html` — the tracker page
- `docs/css/style.css` — visual style, copied from `rdeb-analytics` and extended only for cards, badges, and buttons
- `docs/notebooks.json` — the card list
- `docs/js/render.js` — turns that JSON into the page

## How to add a notebook card

Edit `docs/notebooks.json`. Adding a card is one new object in the `notebooks` array of the right project.

A finished notebook looks like this:

```json
{
  "number": "05",
  "title": "Short title",
  "description": "One plain-language sentence about what the notebook does.",
  "status": "Done",
  "date": "2026-12-15",
  "result": "One line with only numbers the notebook actually produced.",
  "colab": "https://colab.research.google.com/drive/FILE_ID",
  "github": "https://github.com/theravingrooster/rdeb-analytics/blob/main/projects/gse171405/notebooks/05_name.ipynb"
}
```

A planned notebook can omit `date`, `result`, `colab`, and `github`:

```json
{
  "number": "06",
  "title": "Short title",
  "description": "One plain-language sentence about what the notebook will do.",
  "status": "Planned"
}
```

Field notes:

- `status` should be `Done`, `Next`, or `Planned`.
- `date` is `YYYY-MM-DD`. The page shows it as a long date.
- Put a key result only when the notebook has been run. Do not invent numbers.
- If `colab` or `github` is missing, that button is left off.
- The project-page button uses the project's `projectPage` URL.

To start a new project section, add another object to the top-level `projects` array, with its own `id`, `title`, `projectPage`, and `notebooks` list.

Commit the change on `main` and push. Pages will update in a minute or two.
