import { surprises } from "../surprises.js";
import { createCalendarDoor } from "./CalendarDoor.js";
import { createProgress } from "./Progress.js";
import { createSurpriseDialog } from "./SurpriseDialog.js";

const STORAGE_KEY = "calendario-adv-13-24-v1";

function loadOpenedDays(storageKey) {
  try {
    return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
  } catch {
    return new Set();
  }
}

export function createCalendar(container, {
  items = surprises.filter(({ day }) => day >= 13 && day <= 24),
  storageKey = STORAGE_KEY,
  timeZone = "America/Mexico_City"
} = {}) {
  const firstDay = items[0]?.day ?? 13;
  const finalDay = items.at(-1)?.day ?? firstDay;
  const openedDays = loadOpenedDays(storageKey);
  for (const day of openedDays) {
    if (day < firstDay || day > finalDay) openedDays.delete(day);
  }
  const progress = createProgress(items.length);
  const status = document.createElement("p");
  status.className = "date-status";
  const grid = document.createElement("section");
  grid.className = "grid";
  grid.setAttribute("aria-label", `Calendario de adviento, del ${firstDay} al ${firstDay + items.length - 1} de diciembre`);
  const dialog = createSurpriseDialog();
  function getToday() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      month: "numeric",
      day: "numeric"
    }).formatToParts(new Date());
    return {
      month: Number(parts.find((part) => part.type === "month").value),
      day: Number(parts.find((part) => part.type === "day").value)
    };
  }

  // Cada cajita tiene un tamaño y un lugar distinto (como un calendario de regalos).
  // area = fila inicio / columna inicio / fila fin / columna fin (cuadrícula de 6 x 4)
  const layout = [
    { day: 19, size: "big",   area: "1 / 1 / 3 / 3", tone: "lilac",  tilt: -1.5 },
    { day: 14, size: "wide",  area: "1 / 3 / 2 / 5", tone: "cream",  tilt: 1 },
    { day: 22, size: "small", area: "1 / 5 / 2 / 6", tone: "plum",   tilt: 2 },
    { day: 17, size: "small", area: "1 / 6 / 2 / 7", tone: "lilac",  tilt: -2 },
    { day: 20, size: "small", area: "2 / 3 / 3 / 4", tone: "plum",   tilt: -1 },
    { day: 24, size: "big",   area: "2 / 4 / 4 / 6", tone: "cream",  tilt: 1.2 },
    { day: 15, size: "small", area: "2 / 6 / 3 / 7", tone: "cream",  tilt: 2.5 },
    { day: 13, size: "tall",  area: "3 / 1 / 5 / 2", tone: "plum",   tilt: 1.5 },
    { day: 18, size: "big",   area: "3 / 2 / 5 / 4", tone: "lilac",  tilt: -1 },
    { day: 23, size: "small", area: "3 / 6 / 4 / 7", tone: "lilac",  tilt: -2.5 },
    { day: 16, size: "small", area: "4 / 4 / 5 / 5", tone: "lilac",  tilt: 2 },
    { day: 21, size: "wide",  area: "4 / 5 / 5 / 7", tone: "plum",   tilt: -1.2 }
  ];
  const byDay = new Map(items.map((item) => [item.day, item]));
  const ordered = [
    ...layout.filter(({ day }) => byDay.has(day)).map((slot) => ({ ...byDay.get(slot.day), slot })),
    ...items.filter(({ day }) => !layout.some((slot) => slot.day === day)).map((item) => ({ ...item, slot: null }))
  ];

  ordered.forEach(({ day, title, message, content, slot }) => {
    const door = createCalendarDoor({
      day,
      slot,
      isOpened: openedDays.has(day),
      onOpen() {
        const { month, day: today } = getToday();
        if (month !== 12 || today < day) {
          refreshDateAvailability();
          return;
        }
        openedDays.add(day);
        localStorage.setItem(storageKey, JSON.stringify([...openedDays]));
        door.classList.add("opened");
        door.classList.remove("today");
        door.setAttribute("aria-label", `Día ${day}, sorpresa descubierta`);
        door.querySelector(".door-icon").textContent = "✦";
        progress.update(openedDays.size);
        dialog.open({
          day,
          title,
          content: content ?? { type: "text", text: message ?? "" }
        });
      }
    });
    grid.append(door);
  });

  function refreshDateAvailability() {
    const { month, day: today } = getToday();
    const isDecember = month === 12;

    [...grid.children].forEach((door) => {
      const day = Number(door.dataset.day);
      const isToday = isDecember && today === day;
      const isLocked = !isDecember || today < day;
      door.disabled = isLocked;
      door.classList.toggle("locked", isLocked);
      door.classList.toggle("today", isToday);
      door.setAttribute("aria-label", `Día ${day}${isLocked ? ", todavía cerrado" : isToday ? ", disponible hoy" : openedDays.has(day) ? ", sorpresa descubierta" : ", abrir sorpresa"}`);
      door.querySelector(".door-icon").textContent = isLocked ? "•" : openedDays.has(day) ? "✦" : "✧";
    });

    if (!isDecember || today < firstDay) {
      status.textContent = `Las ventanas se abrirán del ${firstDay} al ${finalDay} de diciembre.`;
    } else if (today <= finalDay) {
      status.textContent = `Hoy puedes abrir el día ${today} y los días anteriores.`;
    } else {
      status.textContent = "El calendario terminó; puedes volver a ver las sorpresas que abriste.";
    }
  }

  container.replaceChildren(status, progress.element, grid, dialog.element);
  progress.update(openedDays.size);
  refreshDateAvailability();
  const refreshInterval = window.setInterval(refreshDateAvailability, 60_000);
  return () => window.clearInterval(refreshInterval);
}
