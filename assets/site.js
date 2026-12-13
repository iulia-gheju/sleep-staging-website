const menu = document.getElementById("menu");
const nav = document.getElementById("navlinks");
const active = location.pathname.split("/").pop() || "index.html";
for (const link of nav.querySelectorAll("a")) {
  if (link.getAttribute("href") === active) link.setAttribute("aria-current", "page");
}
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggle(!nav.classList.contains("open")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});

const graph = document.getElementById("graph");
if (graph) {
  const choices = document.querySelectorAll("[data-mode]");
  const notes = {
    papers: "Of the 144 papers, 109 were published in 2020–2024. The annual count peaked at 31 in 2024.",
    citations: "Papers published in 2018 received 1,217 citations, the highest total. Counts are grouped by publication year, not the year citations were received."
  };
  function render(rows, mode) {
    for (const choice of choices) choice.setAttribute("aria-pressed", String(mode === choice.dataset.mode));
    const max = Math.max(...rows.map(row => row[mode]));
    const chart = document.createElement("div");
    chart.className = "chart";
    chart.setAttribute("role","list");
    chart.setAttribute("aria-label",mode === "papers" ? "Papers by year" : "Recorded citations by publication year");
    for (const row of rows) {
      const col = document.createElement("div");
      col.className = row[mode] === max ? "bar peak" : "bar";
      col.setAttribute("role","listitem");
      col.setAttribute("aria-label",row.year + ": " + row[mode]);
      col.style.height = (row[mode] / max * 86) + "%";
      const label = document.createElement("small");
      label.textContent = row.year;
      const number = document.createElement("b");
      number.textContent = row[mode].toLocaleString("en-US");
      col.append(label,number);
      chart.appendChild(col);
    }
    graph.replaceChildren(chart);
    document.getElementById("readout").textContent = notes[mode];
  }
  fetch("data/annual.csv").then(r => {
    if (!r.ok) throw new Error("Missing annual summary");
    return r.text();
  }).then(csv => {
    const rows = csv.trim().split(/\r?\n/).slice(1).map(s => {
      const [year,papers,citations] = s.split(",").map(Number);
      return { year,papers,citations };
    });
    render(rows,"papers");
    for (const choice of choices) choice.addEventListener("click",() => render(rows,choice.dataset.mode));
  }).catch(() => {
    graph.textContent = "Open the annual data file below to view the chart values.";
    for (const choice of choices) choice.disabled = true;
  });
}
