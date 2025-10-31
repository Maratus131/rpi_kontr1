import { AbstractComponent } from "../framework/view/view/abstractComponent.js";

function createTripFilterComponentTemplate() {
  return `
    <div class="trip-filter">
      <label>Фильтр по дате:</label>
      <div class="date-range">
        <input type="date" id="start-date-filter" /> —
        <input type="date" id="end-date-filter" />
      </div>

      <label>
        <input type="checkbox" id="completed-filter" />
        Показывать только завершённые поездки
      </label>
    </div>
  `;
}

export default class TripFilterComponent extends AbstractComponent {
  #onChange = null;

  constructor({ onChange }) {
    super();
    this.#onChange = onChange;

    this.element.querySelector('#start-date-filter').addEventListener('change', this.#changeHandler);
    this.element.querySelector('#end-date-filter').addEventListener('change', this.#changeHandler);
    this.element.querySelector('#completed-filter').addEventListener('change', this.#changeHandler);
  }

  #changeHandler = () => {
    const startDate = this.element.querySelector('#start-date-filter').value;
    const endDate = this.element.querySelector('#end-date-filter').value;
    const onlyCompleted = this.element.querySelector('#completed-filter').checked;

    this.#onChange({ startDate, endDate, onlyCompleted });
  };

  get template() {
    return createTripFilterComponentTemplate();
  }
}
