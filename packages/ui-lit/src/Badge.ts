import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("lit-badge")
export class LitBadge extends LitElement {
  static styles = css`
    .badge-container {
      padding: 12px 12px;
      border: 1px solid #eee;
      border-radius: 4px;
    }
  `;

  @property()
  label = "Label";

  render() {
    return html`<div class="badge-container">${this.label}</div>`;
  }
}
