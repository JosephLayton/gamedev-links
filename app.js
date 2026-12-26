(() => {
  const folders = window.FOLDERS;
  const $ = (id) => document.getElementById(id);
  const tabs = $("tabs"), panel = $("folder"), dividers = $("dividers"), sheet = $("sheet"), search = $("search");
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const total = (folder) => folder.subs.reduce((n, s) => n + s.links.length, 0);
  let current = folders[0], sub = null; // sub === null means "Everything"

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  // Text with the search words wrapped in <mark>.
  function marked(text, words) {
    if (!words.length) return [text];
    const pattern = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    return text.split(new RegExp(`(${pattern})`, "gi")).map((part, i) => (i % 2 ? el("mark", { textContent: part }) : part));
  }

  function linkRow([name, url, desc], words) {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return el("li", {},
      el("a", { className: "link", href: url, target: "_blank", rel: "noopener noreferrer" },
        el("span", {},
          el("span", { className: "name" }, ...marked(name, words)),
          el("span", { className: "host" }, host)),
        el("span", { className: "desc" }, ...marked(desc, words))));
  }

  function section(title, links, words) {
    return [el("h3", { textContent: title }), el("ul", {}, ...links.map((l) => linkRow(l, words)))];
  }

  function turn() {
    sheet.classList.remove("turn");
    void sheet.offsetWidth; // restart the animation
    sheet.classList.add("turn");
  }

  function renderTabs(searching) {
    [...tabs.children].forEach((tab, i) => {
      const on = !searching && folders[i] === current;
      tab.setAttribute("aria-selected", on);
      tab.tabIndex = folders[i] === current ? 0 : -1;
    });
  }

  function renderFolder() {
    panel.classList.remove("searching");
    panel.style.setProperty("--folder", current.color);
    panel.setAttribute("aria-labelledby", `tab-${current.id}`);
    $("title").textContent = current.name;
    $("about").textContent = current.about;
    renderTabs(false);

    const entries = [{ name: "Everything", value: null, count: total(current) },
      ...current.subs.map((s) => ({ name: s.name, value: s, count: s.links.length }))];
    dividers.replaceChildren(...entries.map(({ name, value, count }) => {
      const button = el("button", { type: "button", className: "divider", onclick: () => go(current, value) },
        el("span", { textContent: name }), el("span", { textContent: count }));
      button.setAttribute("aria-pressed", value === sub);
      return button;
    }));

    sheet.replaceChildren(...(sub ? [sub] : current.subs).flatMap((s) => section(s.name, s.links, [])));
    $("status").textContent = "";
    turn();
  }

  function renderSearch(words) {
    const hits = [];
    let count = 0;
    for (const folder of folders) {
      for (const s of folder.subs) {
        const found = s.links.filter((l) => {
          const haystack = [folder.name, s.name, ...l].join(" ").toLowerCase();
          return words.every((w) => haystack.includes(w));
        });
        if (found.length) {
          count += found.length;
          hits.push(...section(`${folder.name}: ${s.name}`, found, words));
        }
      }
    }
    panel.classList.add("searching");
    panel.style.setProperty("--folder", "#aab6ca");
    panel.removeAttribute("aria-labelledby");
    renderTabs(true);
    const summary = `${count} ${count === 1 ? "link matches" : "links match"} “${search.value.trim()}”`;
    $("title").textContent = "Search results";
    $("about").textContent = summary;
    $("status").textContent = summary;
    sheet.replaceChildren(...(count ? hits : [el("div", { className: "empty" },
      el("p", { textContent: "Nothing filed under that. Try a shorter word, such as “noise” or “water”." }),
      el("button", { type: "button", textContent: "Clear search", onclick: () => { clearSearch(); search.focus(); } }))]));
  }

  function clearSearch() {
    search.value = "";
    renderFolder();
  }

  // The address bar holds the open folder, so bookmarks and the back button work.
  function go(folder, subfolder = null) {
    search.value = "";
    const hash = `#${folder.id}${subfolder ? "/" + slug(subfolder.name) : ""}`;
    if (location.hash === hash) renderFolder();
    else location.hash = hash;
  }

  function readHash() {
    const [id, subSlug] = location.hash.slice(1).split("/");
    current = folders.find((f) => f.id === id) || folders[0];
    sub = current.subs.find((s) => slug(s.name) === subSlug) || null;
    search.value = "";
    renderFolder();
    const tab = $(`tab-${current.id}`);
    tabs.scrollTo({ left: tab.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2 });
  }

  tabs.append(...folders.map((folder) => {
    const tab = el("button", { type: "button", className: "tab", id: `tab-${folder.id}`, textContent: folder.name, onclick: () => go(folder) });
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "folder");
    tab.style.setProperty("--c", folder.color);
    return tab;
  }));

  tabs.addEventListener("keydown", (e) => {
    const i = folders.indexOf(current), n = folders.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(folders[next]);
    $(`tab-${folders[next].id}`).focus({ preventScroll: true });
  });

  search.addEventListener("input", () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length) renderSearch(words);
    else renderFolder();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    } else if (e.key === "Escape" && search.value) {
      clearSearch();
    }
  });

  window.addEventListener("hashchange", readHash);
  readHash();
})();
