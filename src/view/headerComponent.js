import { AbstractComponent } from "../framework/view/view/abstractComponent.js";

function createHeaderComponentTemplate() {
  return `<h1>Планер поездок</h1>`;
}

export default class HeaderComponent extends AbstractComponent {
  get template() {
    return createHeaderComponentTemplate();
  }
}
