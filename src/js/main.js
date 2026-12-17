// Entry point for webpack.
// Imports the compiled stylesheet so webpack extracts it into app/dist/styles.css.
// Bootstrap JavaScript is intentionally NOT imported at this stage.
import "../scss/main.scss";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});
