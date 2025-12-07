import { LitElement, css, html } from 'lit'
import "@g-components/lit-text";

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
export class MyElement extends LitElement {
  static get properties() {
    return {
    };
  }

  constructor() {
    super();
  }

  render() {
    return html`
      <lit-text tag-html="h1" content="Texto con h1"></lit-text>
      <lit-text tag-html="h2" content="Texto con h2"></lit-text>
      <lit-text tag-html="h3" content="Texto con h3"></lit-text>
      <lit-text tag-html="h4" content="Texto con h4"></lit-text>
      <lit-text tag-html="h5" content="Texto con h5"></lit-text>
      <lit-text tag-html="h6" content="Texto con h6"></lit-text>
      <lit-text tag-html="p" content="Texto con p"></lit-text>
      <lit-text tag-html="span" content="Texto con span"></lit-text>
    `;
  }
}

customElements.define('my-element', MyElement);
