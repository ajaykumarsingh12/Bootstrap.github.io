let bg_secondary = document.querySelector("div.jsbg");
bg_secondary.addEventListener("mouseover", (e) => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  if (e.target.classList.contains("col-sm-6")) {
    e.target.style.cssText = `background: rgb(${r}, ${g}, ${b});border-radius:20px`;
  }
});
