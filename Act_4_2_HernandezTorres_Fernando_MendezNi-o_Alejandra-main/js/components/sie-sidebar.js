import { SIEElement } from "../SIEElement.js";
import { emit } from "../utils.js";


//Menú institucional

export class SIESidebar extends SIEElement {
  connectedCallback() {
    const items = [
      ["kardex", "Kardex"],
      ["portal", "Portal Alumnos Ing"],
      ["caja", "Caja Virtual"],
      ["agenda", "Agenda Ing"]
    ];

    this.paint(`
      <nav aria-label="Enlaces institucionales">
        <div>
          ${items.map(([id, label], index) => `
            <button data-id="${id}" class="${index === 0 ? "primary" : ""}">
              ${label}
            </button>
          `).join("")}
        </div>
      </nav>
    `, `
      :host { height: 100%; }
      nav { background: #fff; padding: 16px; height: 100%; }
      nav > div { padding: 16px 26px; background: var(--background); }
      button { width: 100%; margin-bottom: 8px; background: #fff; color: #000; }
      button:last-child { margin-bottom: 0; }
      button.primary, button:hover { background: var(--blue); color: #fff; }

      @media(max-width: 1024px) {
        nav > div { padding: 12px 20px; }
        button { margin-bottom: 6px; padding: 10px 16px; }
      }

      @media(max-width: 900px) {
        nav > div { display: flex; flex-direction: column; gap: 0; padding: 12px; }
        button { flex: none; width: 100%; margin: 0 0 6px 0; }
        button:last-child { margin-bottom: 0; }
      }

      @media(max-width: 768px) {
        nav { padding: 12px; }
        nav > div { padding: 10px; gap: 4px; }
        button { margin-bottom: 4px; padding: 8px 14px; font-size: 13px; }
      }

      @media(max-width: 600px) {
        nav { padding: 8px; }
        nav > div { padding: 8px; }
        button { margin-bottom: 4px; padding: 6px 12px; font-size: 12px; }
      }
    `);

    this.shadowRoot.addEventListener("click", event => {
      const button = event.target.closest("[data-id]");
      if (!button) return;

      emit(this, "sie-institutional", { id: button.dataset.id });
    });
  }
}
