import { AbstractComponent } from "../framework/view/view/abstractComponent.js";

function createTripListComponentTemplate() {
    return (`<div class="trip-list">
            <h2>Поездки</h2>
            <ul id="trip-list">
                
            </ul>
        </div>`)
}


export default class TripListComponent extends AbstractComponent {
    get template() {
        return createTripListComponentTemplate();
    }
}