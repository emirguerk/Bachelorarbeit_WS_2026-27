import { ChartType } from "../../shared/enums/chartTypeEnum"
import { LineChartCurve } from "../../shared/enums/lineChartCurveEnum"
import { getAppState, getChartInstance } from "../../shared/state/AppState"
import { IBarOptions, IDonutOptions, ILineOptions } from "../../shared/types/ISpecificChartOptions"
import { customizeChartEvents } from "../functions/customizeChartEvents"

class CustomizeChartComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `<div>
            <div>
                <label for="title">Title</label>
                <input type="text" id="title-input" name="title" placeholder="Enter a title here" value="${this.getTitle()}" />
            </div>
            <div>
                <label for="description">Description</label>
                <textarea name="description" id="description-input" placeholder="Enter a description here">${this.getDescription()}</textarea>
            </div>
            ${this.getHtmlForSpecificChartType()}
        </div>`

        customizeChartEvents()
    }

    private getTitle(): string {        
        return getChartInstance().getTitle()
    }

    private getDescription(): string {
        return getChartInstance().getDescription()
    }

    private getHtmlForSpecificChartType() :string {
        const currentChartType = getAppState().chartType
        const chartInstance = getChartInstance()

        switch(currentChartType){
            case ChartType.DONUT:
                const getDonutOptions = chartInstance.getSpecificChartOptions() as IDonutOptions

                return `
                    <div>
                        <label for="show-total">Show Total</label>
                        <ul id="radio-container">
                            <li>
                                <input type="radio" name="show-total" value="0" ${!getDonutOptions.showTotal && "checked"} />
                                <label for="no">No</label>
                            </li>

                            <li>
                                <input type="radio" name="show-total" value="1" ${getDonutOptions.showTotal && "checked"} />
                                <label for="yes">Yes</label>
                            </li>
                        </ul>
                    </div>
                `
            case ChartType.LINE:
                const getLineOptions = chartInstance.getSpecificChartOptions() as ILineOptions

                return `
                    <div>
                        <label for="line-type">Line Type</label>
                        <ul id="radio-container">
                            <li>
                                <input type="radio" name="line-type" value="straight" ${getLineOptions.curve === LineChartCurve.STRAIGHT && "checked"} />
                                <label for="straight">Straight</label>
                            </li>

                            <li>
                                <input type="radio" name="line-type" value="smooth" ${getLineOptions.curve === LineChartCurve.SMOOTH && "checked"} />
                                <label for="smooth">Smooth</label>
                            </li>

                            <li>
                                <input type="radio" name="line-type" value="stepline" ${getLineOptions.curve === LineChartCurve.STEPLINE && "checked"} />
                                <label for="stepline">Stepline</label>
                            </li>
                        </ul>
                    </div>
                `
            default:
                const getBarOptions = chartInstance.getSpecificChartOptions() as IBarOptions

                return `
                    <div>
                        <label for="layout">Layout</label>
                        <ul id="radio-container">
                            <li>
                                <input type="radio" name="layout" value="0" ${!getBarOptions.horizontal && "checked"} />
                                <label for="vertical">Vertical</label>
                            </li>

                            <li>
                                <input type="radio" name="layout" value="1" ${getBarOptions.horizontal && "checked"} />
                                <label for="horizontal">Horizontal</label>
                            </li>
                        </ul>
                    </div>
                `
        }
    }
}

customElements.define('customize-chart-view', CustomizeChartComponent)