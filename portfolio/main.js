// Fills the page from content.js. You shouldn't need to edit this file.
(function () {
  const c = window.CONTENT;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  document.querySelectorAll("[data-field]").forEach((node) => {
    node.textContent = c[node.dataset.field] || "";
  });
  document.title = `${c.name}`;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Ventures timeline: each venture opens to show more detail.
  const timeline = document.getElementById("timeline");
  c.ventures.forEach((v, i) => {
    const li = el("li", "venture");
    li.append(el("span", "venture-year", v.year));

    const body = el("div", "venture-body");
    const button = el("button", "venture-toggle");
    const panelId = `venture-${i}`;
    button.setAttribute("aria-expanded", v.open ? "true" : "false");
    button.setAttribute("aria-controls", panelId);

    const head = el("span", "venture-head");
    head.append(el("span", "venture-name", v.name));
    head.append(el("span", "venture-meta", `${v.role}, ${v.status.toLowerCase()}`));
    button.append(head, el("span", "venture-summary", v.summary));

    const panel = el("div", "venture-panel");
    panel.id = panelId;
    const inner = el("div", "venture-panel-inner");
    inner.append(el("p", "", v.details));
    if (v.link) {
      const a = el("a", "", `Visit ${v.name}`);
      a.href = v.link;
      inner.append(a);
    }
    panel.append(inner);

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
    });

    body.append(button, panel);
    li.append(body);
    timeline.append(li);
  });

  const services = document.getElementById("services");
  c.services.forEach((s) => {
    const item = el("div", "service");
    item.append(el("h3", "", s.title), el("p", "", s.text));
    services.append(item);
  });

  const aboutText = document.getElementById("about-text");
  c.about.forEach((p) => aboutText.append(el("p", "", p)));

  const facts = document.getElementById("facts");
  c.facts.forEach((f) => {
    const row = el("div", "fact");
    row.append(el("dt", "", f.label), el("dd", "", f.value));
    facts.append(row);
  });

  const email = document.getElementById("email-link");
  email.textContent = c.contact.email;
  email.href = `mailto:${c.contact.email}`;
  document.getElementById("hero-email").href = `mailto:${c.contact.email}`;

  const links = document.getElementById("links");
  [
    ["LinkedIn", c.contact.linkedin],
    ["GitHub", c.contact.github],
  ].forEach(([label, url]) => {
    if (!url) return;
    const li = el("li");
    const a = el("a", "", label);
    a.href = url;
    a.rel = "me noopener";
    li.append(a);
    links.append(li);
  });
})();
