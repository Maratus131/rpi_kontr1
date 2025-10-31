import generateID from "../utils.js";

export default class TripModel {
    #trips = [];
    #observers = [];

    constructor(initialTrips = []) {
        this.#trips = [...initialTrips];
    }

    get trips() {
        return this.#trips;
    }

    addTrip(trip) {
        const newTrip = {
            id: generateID(),
            destination: trip.destination,
            date: trip.date,
            notes: trip.notes,
            status: trip.status
        }
        this.#trips.push(newTrip);
        this.#notifyObservers();
    }

    removeTrip(id) {
        this.#trips = this.#trips.filter(t => t.id !== id);
        this.#notifyObservers();
    }

    updateTrip(id, updatedTrip) {
        const index = this.#trips.findIndex(t => t.id === id);
        if (index !== -1) {
            this.#trips[index] = updatedTrip;
            this.#notifyObservers();
        }
    }

    addObserver(observer) {
        this.#observers.push(observer);
    }

    #notifyObservers() {
        for (const observer of this.#observers) {
            observer();
        }
    }

    getFilteredTrips(startDate, endDate, onlyCompleted) {
        return this.#trips.filter((trip) => {
            const matchStatus = !onlyCompleted || trip.status === 'Completed';

            if (startDate && endDate) {
                return (
                    matchStatus &&
                    trip.date >= startDate &&
                    trip.date <= endDate
                );
            }

            if (startDate) {
                return matchStatus && trip.date >= startDate;
            }

            if (endDate) {
                return matchStatus && trip.date <= endDate;
            }

            return matchStatus;
        });
    }

}