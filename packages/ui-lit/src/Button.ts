import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("lit-button")
export class LitButton extends LitElement {
  static styles = css`
    button {
      padding: 8px 12px;
      background: #222;
      color: white;
      border-radius: 4px;
      border: none;
      cursor: pointer;
    }
  `;

  @property()
  label = "Click";

  render() {
    return html`<button>${this.label}</button>`;
  }
}
