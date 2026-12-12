(function () {
  var KEY = "wordnest.lang";
  var params = new URLSearchParams(window.location.search);
  var query = params.get("lang");
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var lang = (query === "en" || query === "zh") ? query : (stored === "en" || stored === "zh" ? stored : "zh");

  function apply(value, persist) {
    var zh = value === "zh";
    document.body.classList.toggle("lang-zh", zh);
    document.body.classList.toggle("lang-en", !zh);
    document.documentElement.lang = zh ? "zh-Hant" : "en";
    var title = document.querySelector("title");
    if (title) {
      var next = title.getAttribute(zh ? "data-zh" : "data-en");
      if (next) document.title = next;
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var description = meta.getAttribute(zh ? "data-zh" : "data-en");
      if (description) meta.setAttribute("content", description);
    }
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var active = button.getAttribute("data-set-lang") === value;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (persist) {
      try { localStorage.setItem(KEY, value); } catch (e) {}
    }
  }

  apply(lang, false);
  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-set-lang"), true);
    });
  });
})();
