import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("lit-input")
export class LitInput extends LitElement {
  static styles = css`
    .input-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    input {
      padding: 12px 12px;
      background: #eee;
      color: white;
      border-radius: 4px;
      border: none;
    }
  `;

  @property()
  label = "Label";

  render() {
    return html`<div class="input-container">${this.label}<input /></div>`;
  }
}
