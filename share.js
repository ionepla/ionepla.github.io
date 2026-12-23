/* Share links: uses the phone's own share sheet when there is one, otherwise copies the link.
   Works for any [data-share] link, including ones added later (the picture viewers). */
(function () {
  function done(el, msg) {
    var old = el.getAttribute("data-label") || el.textContent;
    el.setAttribute("data-label", old); el.textContent = msg;
    setTimeout(function () { el.textContent = old; }, 2000);
  }
  function copy(url, el) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(el, "Link copied"); }, function () { fallback(url, el); });
    } else { fallback(url, el); }
  }
  function fallback(url, el) {
    var t = document.createElement("textarea"); t.value = url; t.setAttribute("readonly", "");
    t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); done(el, "Link copied"); } catch (e) { done(el, url); }
    document.body.removeChild(t);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-share]");
    if (!el) return;
    e.preventDefault();
    var url = el.getAttribute("data-url") || (location.origin + location.pathname);
    var title = el.getAttribute("data-title") || document.title;
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); }
    else { copy(url, el); }
  });
})();
