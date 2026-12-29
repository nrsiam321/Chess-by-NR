// Loaded first, as a normal script, so it can catch errors from everything else.
(function () {
  const errors = [];
  let toggle, panel, list;

  function render() {
    if (!toggle) return;
    toggle.textContent = "Errors: " + errors.length;
    toggle.classList.toggle("has-errors", errors.length > 0);
    list.textContent = errors.length ? errors.join("\n\n") : "No errors so far.";
  }

  function log(message) {
    errors.push(new Date().toLocaleTimeString() + "  " + message);
    render();
  }

  window.addEventListener("error", function (e) {
    const el = e.target;
    if (el && el !== window) {
      log("Could not load: " + (el.src || el.href || el.tagName));
    } else {
      log(e.message + " (" + (e.filename || "?").split("/").pop() + ":" + e.lineno + ")");
    }
  }, true);

  window.addEventListener("unhandledrejection", function (e) {
    log("Promise: " + ((e.reason && e.reason.message) || e.reason));
  });

  function button(text, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  document.addEventListener("DOMContentLoaded", function () {
    panel = document.createElement("div");
    panel.className = "error-panel";
    panel.hidden = true;

    list = document.createElement("pre");

    const test = button("Test error", function () {
      setTimeout(function () { throw new Error("Test error: the panel works"); });
    });
    const clear = button("Clear", function () {
      errors.length = 0;
      render();
    });
    panel.append(list, test, clear);

    toggle = button("", function () { panel.hidden = !panel.hidden; });
    toggle.className = "error-toggle";

    document.body.append(panel, toggle);
    render();
  });

  window.logError = log;
})();
