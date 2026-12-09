(function () {
  "use strict";

  var root = document.documentElement;

  // Keep the CSS in sync with the real header height (used for panel sizing and snap offset)
  var header = document.querySelector(".site-header");
  function setHeaderHeight() {
    if (header) root.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);

  // Mobile menu toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    // Close the menu after tapping a link
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  // "Email me": on computers, show a choice of Gmail / Outlook / Yahoo / email app instead of
  // following the mailto link, which opens a blank window when no email program is set up.
  // Phones and tablets (touch screens) handle mailto well, so they keep the direct link.
  var emailToggle = document.querySelector(".email-toggle");
  var emailOptions = document.getElementById("email-options");
  var isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  if (emailToggle && emailOptions && !isTouch) {
    emailToggle.setAttribute("role", "button");
    emailToggle.setAttribute("aria-expanded", "false");
    emailToggle.addEventListener("click", function (e) {
      e.preventDefault();
      var open = emailOptions.hidden;
      emailOptions.hidden = !open;
      emailToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // "Copy" buttons: copy the text of the element named in data-copy, then confirm
  document.querySelectorAll(".copy-btn[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.querySelector(btn.getAttribute("data-copy"));
      if (!target) return;
      var text = target.textContent.trim();
      var done = function () {
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 2000);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        // Fallback: select the text so the visitor can copy it themselves
        var range = document.createRange();
        range.selectNodeContents(target);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  // Keep the footer year current
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Panels: fade content in as each one scrolls into view, and highlight the matching nav link and side dot
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  var dotLinks = Array.prototype.slice.call(document.querySelectorAll(".dots a"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a:not(.btn)"));

  // Stagger the items inside each panel so they arrive one after another
  panels.forEach(function (panel) {
    panel.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--d", (i * 0.08).toFixed(2) + "s");
    });
  });

  // Without IntersectionObserver (very old browsers), just show everything
  if (!("IntersectionObserver" in window)) {
    panels.forEach(function (panel) { panel.classList.add("in-view"); });
    return;
  }

  // 1) Reveal: as soon as a bit of a panel is visible
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.12 });
  panels.forEach(function (panel) { revealObserver.observe(panel); });

  // 2) Active section: whichever panel crosses the middle of the screen
  function setActive(id) {
    dotLinks.concat(navLinks).forEach(function (link) {
      var on = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  var activeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && entry.target.id) setActive(entry.target.id);
    });
  }, { rootMargin: "-40% 0px -40% 0px", threshold: 0 });
  panels.forEach(function (panel) { activeObserver.observe(panel); });
})();
