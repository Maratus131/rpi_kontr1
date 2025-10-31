import { AbstractComponent } from "../framework/view/view/abstractComponent.js";

function createEditTripModalComponentTemplate(trip) {
  const isPlanned = trip.status === "Planned";
  const isCompleted = trip.status === "Completed";

  return `
    <div class="modal-overlay">
      <div class="modal">
        <h2>Редактировать поездку</h2>
        <form class="edit-trip-form">
          <input type="text" class="edit-trip-destination" value="${trip.destination}" required />
          <input type="date" class="edit-trip-date" value="${trip.date}" required />
          <input type="text" class="edit-trip-notes" value="${trip.notes}" />

          <fieldset>
            <legend>Статус поездки:</legend>
            <label>
              <input type="radio" name="edit-trip-status" value="Planned" ${isPlanned ? "checked" : ""} required />
              Запланировано
            </label>
            <label>
              <input type="radio" name="edit-trip-status" value="Completed" ${isCompleted ? "checked" : ""} required />
              Выполнено
            </label>
          </fieldset>

          <div class="modal-buttons">
            <button type="submit" class="save-book">Сохранить</button>
            <button type="button" class="cancel-trip">Отмена</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export default class EditTripModalComponent extends AbstractComponent {
    #trip = null;
    #handleSave = null;
    #handleCancel = null;

    constructor({ trip, onSave, onCancel }) {
        super();
        this.#trip = trip;
        this.#handleSave = onSave;
        this.#handleCancel = onCancel;


        this.element.querySelector('.edit-trip-form').addEventListener('submit', this.#submitHandler);
        this.element.querySelector('.cancel-trip').addEventListener('click', this.#cancelHandler);
    }


    #submitHandler = (evt) => {
        evt.preventDefault();
        const destination = this.element.querySelector('.edit-trip-destination').value.trim();
        const date = this.element.querySelector('.edit-trip-date').value;
        const notes = this.element.querySelector('.edit-trip-notes').value.trim();
        const status = this.element.querySelector('input[name="edit-trip-status"]:checked').value;


        if (destination && date) {
            this.#handleSave(this.#trip.id, { id: this.#trip.id, destination, date, notes, status });
        }
    }


    #cancelHandler = () => this.#handleCancel();


    get template() {
        return createEditTripModalComponentTemplate(this.#trip);
    }
}