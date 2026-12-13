export function createProgress(total) {
  const element = document.createElement("div");
  element.className = "progress";
  element.setAttribute("aria-live", "polite");
  element.innerHTML = `
    <span class="progress-label"></span>
    <div class="progress-track" aria-hidden="true"><div class="progress-fill"></div></div>`;

  const label = element.querySelector(".progress-label");
  const fill = element.querySelector(".progress-fill");

  return {
    element,
    update(openedCount) {
      label.textContent = `${openedCount} de ${total} descubiertas`;
      fill.style.width = `${total ? openedCount / total * 100 : 0}%`;
    }
  };
}
