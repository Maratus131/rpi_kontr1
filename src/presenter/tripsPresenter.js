import TripListComponent from '../view/tripListComponent.js';
import TripItemComponent from '../view/tripItemComponent.js';
import EditTripModalComponent from '../view/editTripModal.js';
import { render } from '../framework/view/render.js';

export default class TripsPresenter {
  #tripModel = null;
  #boardContainer = null;
  #tripListComponent = new TripListComponent();
  #currentFilter = { startDate: '', endDate: '', onlyCompleted: false };
  #modalComponent = null;

  constructor({ boardContainer, tripModel }) {
    this.#boardContainer = boardContainer;
    this.#tripModel = tripModel;
    this.#tripModel.addObserver(this.#handleModelChange.bind(this));
  }

  init() {
    render(this.#tripListComponent, this.#boardContainer);
    this.#renderTrips();
  }

  #renderTrips() {
    const listElement = this.#tripListComponent.element.querySelector('#trip-list');
    listElement.innerHTML = '';

    const filteredTrips = this.#tripModel.getFilteredTrips(
      this.#currentFilter.startDate,
      this.#currentFilter.endDate,
      this.#currentFilter.onlyCompleted
    );

    for (const trip of filteredTrips) {
      render(
        new TripItemComponent({
          trip,
          onDelete: this.#handleDeleteTrip.bind(this),
          onEdit: this.#handleEditTrip.bind(this),
        }),
        listElement
      );
    }
  }

  #handleModelChange() {
    this.#renderTrips();
  }

  addTrip(trip) {
    this.#tripModel.addTrip(trip);
  }

  #handleDeleteTrip(id) {
    this.#tripModel.removeTrip(id);
  }

  #handleEditTrip(trip) {
    if (this.#modalComponent) return;

    this.#modalComponent = new EditTripModalComponent({
      trip,
      onSave: this.#handleSaveTrip.bind(this),
      onCancel: this.#handleCloseModal.bind(this),
    });

    document.body.appendChild(this.#modalComponent.element);
  }

  #handleSaveTrip(id, updatedTrip) {
    this.#tripModel.updateTrip(id, updatedTrip);
    this.#handleCloseModal();
  }

  #handleCloseModal() {
    if (this.#modalComponent) {
      this.#modalComponent.element.remove();
      this.#modalComponent = null;
    }
  }

  setFilter(filter) {
    this.#currentFilter = filter;
    this.#renderTrips();
  }
}
