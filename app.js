(() => {
  const folders = window.FOLDERS;
  const $ = (id) => document.getElementById(id);
  const tabs = $("tabs"), panel = $("folder"), dividers = $("dividers"), sheet = $("sheet"), search = $("search");
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const total = (folder) => folder.subs.reduce((n, s) => n + s.links.length, 0);
  let current = folders[0], sub = null; // sub === null means "Everything"

  const svg = (body, box = "0 0 24 24") => {
    const holder = document.createElement("span");
    holder.innerHTML = `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
    return holder.firstChild;
  };
  const folderLine = () => svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>');
  const linkIcon = () => svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 15l6-6M10 9h5v5"/>');
  // The macOS-style folder: darker back with its curved tab, lighter front, two creases.
  const folderIcon = () => svg(`
    <path style="fill:color-mix(in srgb, var(--c) 76%, #003a66)" d="M2 9Q2 2 9 2H21C27 2 28 9 35 9H55Q62 9 62 16V42Q62 49 55 49H9Q2 49 2 42Z"/>
    <rect style="fill:var(--c)" x="2" y="15" width="60" height="36" rx="7"/>
    <path style="stroke:#fff;stroke-opacity:.45;stroke-width:.8" d="M3 43H61M3 46H61"/>`, "0 0 64 52");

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
        el("span", { className: "file" }, linkIcon(),
          el("span", {},
            el("span", { className: "name" }, ...marked(name, words)),
            el("span", { className: "host" }, host))),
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

  function showPath(parts, count) {
    $("path").replaceChildren(folderLine(), el("span", { textContent: "Dev Drawer" }), ...parts.flatMap((p) => [el("span", { textContent: "›" }), folderLine(), el("span", { textContent: p })]),
      el("span", { className: "total", textContent: `${count} ${count === 1 ? "item" : "items"}` }));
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
      const button = el("button", { type: "button", className: value ? "divider" : "divider root", onclick: () => go(current, value) },
        folderLine(), el("span", { textContent: value ? name : current.name }), el("span", { className: "count", textContent: count }));
      button.setAttribute("aria-pressed", value === sub);
      return button;
    }));

    sheet.replaceChildren(...(sub ? [sub] : current.subs).flatMap((s) => section(s.name, s.links, [])));
    $("status").textContent = "";
    showPath([current.name, ...(sub ? [sub.name] : [])], sub ? sub.links.length : total(current));
    $("up").disabled = !sub;
    sheet.scrollTop = 0;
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
    showPath(["Search"], count);
    $("up").disabled = true;
    sheet.scrollTop = 0;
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
    const tab = el("button", { type: "button", className: "tab", id: `tab-${folder.id}`, onclick: () => go(folder) },
      folderIcon(), el("span", { className: "label", textContent: folder.name }));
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

  $("back").onclick = () => history.back();
  $("forward").onclick = () => history.forward();
  $("up").onclick = () => go(current);
  // Where the browser can say whether there is history to move through, grey out the arrows.
  const syncArrows = () => {
    if (!window.navigation) return;
    $("back").disabled = !navigation.canGoBack;
    $("forward").disabled = !navigation.canGoForward;
  };
  window.navigation?.addEventListener("currententrychange", syncArrows);
  syncArrows();

  const root = document.documentElement;
  const setTheme = (night) => {
    if (night) root.dataset.theme = "dracula";
    else delete root.dataset.theme;
    $("day").setAttribute("aria-pressed", !night);
    $("night").setAttribute("aria-pressed", night);
  };
  const choose = (night) => {
    setTheme(night);
    try { localStorage.setItem("theme", night ? "dracula" : "light"); } catch {} // storage can be blocked
  };
  $("day").onclick = () => choose(false);
  $("night").onclick = () => choose(true);
  setTheme(root.dataset.theme === "dracula");

  window.addEventListener("hashchange", readHash);
  readHash();
})();
