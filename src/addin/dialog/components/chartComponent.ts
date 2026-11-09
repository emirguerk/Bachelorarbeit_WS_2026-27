import { chartEvents } from "../functions/chartEvents"

class ChartComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <button id="zoom-button"></button>
            <figure id="chart"></figure>
        `

        chartEvents()
    }
}

customElements.define('chart-view', ChartComponent)