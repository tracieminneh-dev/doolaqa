// CS QA app shell: adds the collapsible side panel (Dashboard, Team report,
// Ticket scanner, Admin) to a page. The collapsed state is remembered per
// browser. Team report, Ticket scanner and Admin need Google sign-in.
(function () {
  var html = document.documentElement;
  var KEY = "qa-side-collapsed";
  try { if (localStorage.getItem(KEY) === "1") html.classList.add("qa-collapsed"); } catch (e) {}
  html.classList.add("qa-shell");

  var ICONS = {
    dash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>',
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/><path d="M11 8v6"/></svg>',
    admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
  };
  // Each item has its own brand colour (tint for the icon tile, solid when active).
  var ITEMS = [
    { id: "dash", href: "/", label: "Dashboard", color: "#4F8FF6", tint: "#EEF3FE" },
    { id: "team", href: "/admin#team-report", label: "Team report", color: "#1F9D55", tint: "#E3F9EA", lock: true },
    { id: "scan", href: "/scanner", label: "Ticket scanner", color: "#D9577A", tint: "#FFE7EC", lock: true },
    { id: "admin", href: "/admin", label: "Admin", color: "#B88A00", tint: "#FEF4CC", lock: true }
  ];

  function current() {
    var p = location.pathname.replace(/\/+$/, "") || "/";
    if (p === "/scanner" || p === "/scanner.html") return "scan";
    if (p === "/admin" || p === "/admin.html") return location.hash === "#team-report" ? "team" : "admin";
    return "dash";
  }

  function build() {
    var side = document.createElement("aside");
    side.className = "qa-side";
    side.setAttribute("aria-label", "CS QA navigation");
    var h = '<div class="qa-stripe" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="qa-brand"><span class="qa-mark" aria-hidden="true">QA</span><span class="qa-label">CS QA</span></div><nav class="qa-nav">';
    ITEMS.forEach(function (it) {
      h += '<a href="' + it.href + '" data-id="' + it.id + '" title="' + it.label + '" style="--qa-color:' + it.color + ';--qa-tint:' + it.tint + '">' +
        '<span class="qa-ico" aria-hidden="true">' + ICONS[it.id] + '</span><span class="qa-label">' + it.label + '</span>' +
        (it.lock ? '<span class="qa-lock" title="Needs doola Google sign-in">Sign-in</span>' : "") + "</a>";
    });
    h += '</nav><button class="qa-toggle" type="button" aria-label="Collapse side panel">' + ICONS.chev + '<span class="qa-label">Collapse</span></button>';
    side.innerHTML = h;
    document.body.insertBefore(side, document.body.firstChild);

    var burger = document.createElement("button");
    burger.className = "qa-burger"; burger.type = "button"; burger.setAttribute("aria-label", "Open navigation"); burger.innerHTML = ICONS.menu;
    document.body.insertBefore(burger, side);

    function mark() {
      var cur = current();
      side.querySelectorAll(".qa-nav a").forEach(function (a) {
        var on = a.getAttribute("data-id") === cur;
        a.classList.toggle("on", on);
        if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      });
    }
    mark();
    window.addEventListener("hashchange", mark);

    var toggle = side.querySelector(".qa-toggle");
    function syncToggle() {
      var c = html.classList.contains("qa-collapsed");
      toggle.setAttribute("aria-label", c ? "Expand side panel" : "Collapse side panel");
      toggle.querySelector(".qa-label").textContent = c ? "Expand" : "Collapse";
    }
    syncToggle();
    toggle.addEventListener("click", function () {
      var c = html.classList.toggle("qa-collapsed");
      try { localStorage.setItem(KEY, c ? "1" : "0"); } catch (e) {}
      syncToggle();
      window.dispatchEvent(new Event("resize")); // charts re-measure their width
    });
    burger.addEventListener("click", function () { html.classList.toggle("qa-open"); });
    side.addEventListener("click", function (e) { if (e.target.closest("a")) html.classList.remove("qa-open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") html.classList.remove("qa-open"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
