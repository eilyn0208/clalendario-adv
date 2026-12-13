import { createCalendar } from "./components/Calendar.js";
import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="page">
    <h1>12 pequeñas<br><span>sorpresas</span></h1>
    <p class="intro">Del 13 al 24 de diciembre, cada día guarda un momento bonito. Una ventana nueva se abre cada día.</p>
    <div id="calendar-app"></div>
    <p class="hint">Las fechas futuras se abrirán cuando llegue su día </p>
  </main>`;

createCalendar(document.querySelector("#calendar-app"));
