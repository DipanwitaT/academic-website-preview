/* Local, dependency-free homepage and publication interactions. */
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("news-year");
  if (select) {
    const years = [...document.querySelectorAll(".news-year")];
    const scroll = document.getElementById("news-archive");
    function showYear() {
      years.forEach(year => { year.hidden = year.dataset.year !== select.value; });
      scroll.scrollTop = 0;
    }
    select.addEventListener("change", showYear);
    showYear();
  }
  const input = document.getElementById("publication-search");
  if (input) {
    const items = [...document.querySelectorAll("#publication ol > li")];
    const status = document.getElementById("publication-status");
    function filter() {
      const q = input.value.trim().toLowerCase();
      let matches = 0;
      items.forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(q);
        if (!item.hidden) matches++;
      });
      status.textContent = q ? matches + " matching publications" : "";
    }
    input.addEventListener("input", filter);
  }
  const details = document.querySelector(".bio-details");
  if (details) details.addEventListener("toggle", () => {
    details.querySelector("summary").textContent = details.open ? "Show shorter biography" : "Read full biography";
  });
});