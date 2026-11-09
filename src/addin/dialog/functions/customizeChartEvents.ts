import { ChartType } from "../../shared/enums/chartTypeEnum"
import { LineChartCurve } from "../../shared/enums/lineChartCurveEnum"
import { getAppState, getChartInstance } from "../../shared/state/AppState"
import { refreshView } from "./refreshView"

export function customizeChartEvents(){
    addTitleInputEvent()
    addDescriptionInputEvent()
    addchartOptionRadioInputEvent()
}

function addTitleInputEvent(){
    const { titleInput } = getCustomizeHtmlElemnts()
    const chartInstance = getChartInstance()

    titleInput.addEventListener('change', (event) => {
        const target = event.target as HTMLInputElement
        const value = target.value

        chartInstance.setTitle(value)
        refreshView()
    })
}

function addDescriptionInputEvent(){
    const { descriptionInput } = getCustomizeHtmlElemnts()
    const chartInstance = getChartInstance()

    descriptionInput.addEventListener('change', (event) => {
        const target = event.target as HTMLTextAreaElement
        const value = target.value

        chartInstance.setDescription(value)
        refreshView()
    })
}

function addchartOptionRadioInputEvent(){
    const { chartOptionRadioInputs } = getCustomizeHtmlElemnts()
    const currentChartType = getAppState().chartType
    const chartInstance = getChartInstance()

    chartOptionRadioInputs.forEach((radioInput) => {
        radioInput.addEventListener('change', (event) => {            
            const target = event.target as HTMLInputElement
            const value = target.value

            switch(currentChartType){
                case ChartType.DONUT:
                    chartInstance.setSpecificChartOptions({ showTotal: Boolean(parseInt(value)) })
                    break
                case ChartType.LINE:
                    chartInstance.setSpecificChartOptions({ curve: value as LineChartCurve })
                    break
                default:
                    chartInstance.setSpecificChartOptions({ horizontal: Boolean(parseInt(value)) })
                    break
            }

            refreshView()
        })
    })
}

function getCustomizeHtmlElemnts(){
    const titleInput = document.querySelector('#title-input') as HTMLElement
    const descriptionInput = document.querySelector('#description-input') as HTMLElement
    const chartOptionRadioInputs = document.querySelectorAll('#radio-container input') as NodeList

    return {
        titleInput,
        descriptionInput,
        chartOptionRadioInputs
    }
}