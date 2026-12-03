/* Renders notebook cards from notebooks.json.
   To add a notebook, edit that file — see the README. */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatDate(iso) {
  if (!iso) return "";
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!parts) return iso;
  const year = parts[1];
  const month = MONTHS[Number(parts[2]) - 1];
  const day = String(Number(parts[3]));
  if (!month) return iso;
  return month + " " + day + ", " + year;
}

function statusClass(status) {
  const key = String(status || "").toLowerCase();
  if (key === "done") return "badge badge-done";
  if (key === "next") return "badge badge-next";
  return "badge badge-planned";
}

function button(href, label, primary) {
  if (!href) return "";
  const cls = primary ? "btn btn-primary" : "btn";
  const external = /^https?:\/\//.test(href)
    ? ' rel="noopener" target="_blank"'
    : "";
  return '<a class="' + cls + '" href="' + escapeAttr(href) + '"' + external + ">" + escapeHtml(label) + "</a>";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/'/g, "&#39;");
}

function renderNotebook(notebook, projectPage) {
  const title = (notebook.number ? notebook.number + " · " : "") + (notebook.title || "Untitled notebook");
  const date = formatDate(notebook.date);
  const result = notebook.result
    ? '<p class="nb-result"><strong>Key result.</strong> ' + escapeHtml(notebook.result) + "</p>"
    : "";
  const dateLine = date ? '<p class="nb-date">Date: ' + escapeHtml(date) + "</p>" : "";
  const actions = [
    button(notebook.colab, "Open in Colab", true),
    button(notebook.github, "View on GitHub", false),
    button(projectPage, "Project page", false)
  ].filter(Boolean).join("");

  return (
    '<article class="card">' +
      '<div class="card-top">' +
        '<p class="kicker">Notebook ' + escapeHtml(notebook.number || "") + "</p>" +
        '<span class="' + statusClass(notebook.status) + '">' + escapeHtml(notebook.status || "Planned") + "</span>" +
      "</div>" +
      "<h3>" + escapeHtml(title) + "</h3>" +
      "<p>" + escapeHtml(notebook.description || "") + "</p>" +
      dateLine +
      result +
      (actions ? '<p class="actions">' + actions + "</p>" : "") +
    "</article>"
  );
}

function renderProject(project) {
  const headingId = "project-" + (project.id || "untitled");
  const notebooks = Array.isArray(project.notebooks) ? project.notebooks : [];
  const cards = notebooks.map(function (nb) {
    return renderNotebook(nb, project.projectPage);
  }).join("");

  return (
    '<section aria-labelledby="' + escapeAttr(headingId) + '">' +
      '<h2 id="' + escapeAttr(headingId) + '">' + escapeHtml(project.title || project.id || "Project") + "</h2>" +
      '<div class="notebook-list">' + cards + "</div>" +
    "</section>"
  );
}

function showError(message) {
  const root = document.getElementById("tracker");
  if (!root) return;
  root.innerHTML = '<p class="load-error">' + escapeHtml(message) + "</p>";
}

function render(data) {
  const root = document.getElementById("tracker");
  if (!root) return;
  const projects = data && Array.isArray(data.projects) ? data.projects : [];
  if (!projects.length) {
    showError("No projects are listed in notebooks.json yet.");
    return;
  }
  root.innerHTML = projects.map(renderProject).join("");
}

fetch("notebooks.json", { cache: "no-cache" })
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Could not load notebooks.json (" + response.status + ").");
    }
    return response.json();
  })
  .then(render)
  .catch(function () {
    showError("The notebook list could not be loaded. Check docs/notebooks.json.");
  });
