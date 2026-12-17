// Entry point for webpack.
// Imports the compiled stylesheet so webpack extracts it into app/dist/styles.css.
import "../scss/main.scss";

// Self-hosted Nunito (no CDN). Importing the weights we use bundles the woff2/woff
// files into app/dist and emits their @font-face rules into app/dist/styles.css.
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/500.css";
import "@fontsource/nunito/600.css";

// Bootstrap Collapse plugin. Importing the module also registers its data-api,
// so [data-bs-toggle="collapse"] works without any extra code. This is the only
// Bootstrap JS we need (Popper is not required by Collapse).
import "bootstrap/js/dist/collapse";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});
