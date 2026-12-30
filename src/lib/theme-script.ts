export const themeBootstrapScript = `
(function () {
  var key = "with-react-bootstrap:theme:v1";
  var settings = {
    mode: "system",
    primary: "#5B3DF5",
    radius: 16,
    density: "comfortable"
  };

  try {
    var raw = localStorage.getItem(key);
    if (raw) {
      var saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        if (saved.mode === "light" || saved.mode === "dark") settings.mode = saved.mode;
        if (typeof saved.primary === "string" && /^#[0-9a-f]{6}$/i.test(saved.primary)) {
          settings.primary = saved.primary.toUpperCase();
        }
        if (typeof saved.radius === "number" && isFinite(saved.radius) && saved.radius >= 0 && saved.radius <= 24) {
          settings.radius = Math.round(saved.radius);
        }
        if (saved.density === "compact") settings.density = "compact";
      }
    }
  } catch (_) {}

  function rgb(hex) {
    var value = hex.slice(1);
    return [
      parseInt(value.slice(0, 2), 16),
      parseInt(value.slice(2, 4), 16),
      parseInt(value.slice(4, 6), 16)
    ];
  }

  var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var resolved = settings.mode === "system" ? (systemDark ? "dark" : "light") : settings.mode;
  var root = document.documentElement;
  var channels = rgb(settings.primary);
  var radius = settings.radius + "px";
  var luminance = (0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]) / 255;
  var contrast = luminance > 0.62 ? "#171623" : "#FFFFFF";

  root.setAttribute("data-bs-theme", resolved);
  root.setAttribute("data-theme-mode", settings.mode);
  root.setAttribute("data-density", settings.density);
  root.style.colorScheme = resolved;
  root.style.setProperty("--bs-primary", settings.primary);
  root.style.setProperty("--bs-primary-rgb", channels.join(", "));
  root.style.setProperty("--lab-primary-contrast", contrast);
  root.style.setProperty("--bs-link-color", settings.primary);
  root.style.setProperty("--bs-link-hover-color", settings.primary);
  root.style.setProperty("--bs-border-radius", radius);
  root.style.setProperty("--bs-border-radius-sm", Math.max(0, settings.radius - 4) + "px");
  root.style.setProperty("--bs-border-radius-lg", (settings.radius + 8) + "px");
  root.style.setProperty("--bs-border-radius-xl", (settings.radius + 16) + "px");
  root.style.setProperty("--bs-border-radius-xxl", (settings.radius + 24) + "px");
  root.style.setProperty("--lab-density-y", settings.density === "compact" ? "0.45rem" : "0.75rem");
  root.style.setProperty("--lab-density-x", settings.density === "compact" ? "0.75rem" : "1rem");
})();
`;
