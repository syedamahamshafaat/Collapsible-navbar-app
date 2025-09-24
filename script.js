const togglebtn = document.getElementById("togglediv");
const sidebar = document.querySelector("nav");
const labels = document.querySelectorAll(".label");

sidebar.style.width = "80px";
labels.forEach(label => label.classList.add("hidden"));

let collapsed = true;

togglebtn.addEventListener("click", () => {
  collapsed = !collapsed;

  if (collapsed) {
    sidebar.style.width = "80px"; // collapsed
    labels.forEach(label => label.classList.add("hidden"));
    togglebtn.textContent = "Open";
  } else {
    sidebar.style.width = "256px"; // full width
    labels.forEach(label => label.classList.remove("hidden"));
    togglebtn.textContent = "Close";
  }
});
