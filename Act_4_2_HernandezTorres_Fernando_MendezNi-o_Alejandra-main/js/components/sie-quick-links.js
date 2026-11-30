import { SIEElement } from "../SIEElement.js";
import { emit, icon } from "../utils.js";

export class SIEQuickLinks extends SIEElement {
  connectedCallback() {
    const links = [
      ["calificaciones", "award", "Calificaciones"],
      ["calendario", "calendar", "Calendario"],
      ["entregas", "check", "Entregas"],
      ["avisos", "bell", "Avisos"]
    ];

    this.paint(`
      <section>
        <h2>Accesos rápidos</h2>
        <nav aria-label="Secciones académicas">
          ${links.map(([view, symbol, label]) => `
            <button data-view="${view}">${icon(symbol)} ${label}</button>
          `).join("")}
        </nav>
      </section>
    `, `
      h2 { margin-bottom: 12px; }
      nav {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        padding: 20px;
        border-radius: 7px;
        background: #000;
      }
      button { padding: 6px; min-height: 56px; }
      .icon { width: 38px; height: 38px; }
      
      @media(max-width: 1024px) {
        nav { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 16px; }
        button { min-height: 50px; padding: 8px; font-size: 13px; }
      }
      
      @media(max-width: 768px) {
        nav { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 14px; }
        button { min-height: 48px; padding: 6px; font-size: 12px; }
        .icon { width: 32px; height: 32px; }
      }
      
      @media(max-width: 600px) {
        nav { gap: 8px; padding: 12px; }
        button { flex-direction: column; min-height: 44px; padding: 6px; font-size: 11px; }
        .icon { width: 28px; height: 28px; }
      }
      
      @media(max-width: 480px) {
        nav { gap: 6px; padding: 10px; }
        button { min-height: 40px; padding: 4px; font-size: 10px; }
        .icon { width: 24px; height: 24px; }
      }
    `);

    this.shadowRoot.addEventListener("click", event => {
      const button = event.target.closest("[data-view]");
      if (button) emit(this, "sie-navigate", { view: button.dataset.view });
    });
  }
}
