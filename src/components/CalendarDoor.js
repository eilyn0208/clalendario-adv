export function createCalendarDoor({ day, slot, isOpened, isLocked = false, onOpen }) {
  const button = document.createElement("button");
  button.className = `door${isOpened ? " opened" : ""}${isLocked ? " locked" : ""}`;
  button.type = "button";
  button.dataset.day = day;
  if (slot) {
    button.classList.add(`size-${slot.size}`, `tone-${slot.tone}`);
    button.style.setProperty("--area", slot.area);
    button.style.setProperty("--tilt", `${slot.tilt}deg`);
  }
  button.disabled = isLocked;
  button.setAttribute("aria-label", `Día ${day}${isLocked ? ", todavía cerrado" : isOpened ? ", sorpresa descubierta" : ", abrir sorpresa"}`);
  button.innerHTML = `
    <span class="door-icon" aria-hidden="true">${isLocked ? "🔒" : isOpened ? "✦" : "✧"}</span>
    <span class="door-bow" aria-hidden="true"></span>
    <span class="door-number">${day}</span>`;
  button.addEventListener("click", onOpen);
  return button;
}
