import { ChartType } from "../../shared/enums/chartTypeEnum"
import { setChartType } from "../../shared/state/AppState"
import { refreshView } from "./refreshView"

export function headerEvents(){
    addChangeChartTypeEvent()
    addShowDropdownEvent()
    addUpdateViewEvent()
}

function addChangeChartTypeEvent(){
    const { changeChartTypeButtons } = getButtonElements()

    changeChartTypeButtons.forEach((button) => {
        button.addEventListener('click', (event) => {
            const buttonElement = event.currentTarget as HTMLButtonElement;
            const chartType = buttonElement.dataset.chartType;

            switch(chartType){
                case ChartType.DONUT:
                    setChartType(ChartType.DONUT)
                    break
                case ChartType.LINE:
                    setChartType(ChartType.LINE)
                    break
                default:
                    setChartType(ChartType.BAR)
                    break
            }

            refreshView()
        })
    })
}

function addShowDropdownEvent(){
    const { dropdownContainer, dropdownButton } = getButtonElements()

    if(dropdownButton)
        dropdownButton.addEventListener('click', () => {
            dropdownButton.classList.toggle('dropdown-is-active')
            dropdownContainer.classList.toggle('dropdown-is-active')
        })
}

function addUpdateViewEvent(){
    const { updateViewButton } = getButtonElements()

    if(updateViewButton)
        updateViewButton.addEventListener('click', () => {
            refreshView()
        })
}

function getButtonElements(){
    const dropdownContainer = document.querySelector('header-command-bar ul .dropdown') as HTMLElement
    const dropdownButton = document.querySelector('header-command-bar ul button') as HTMLButtonElement
    const changeChartTypeButtons = document.querySelectorAll('.change-chart-type') as NodeList
    const updateViewButton = document.querySelector('#update-view-button') as HTMLButtonElement

    return {
        dropdownContainer,
        dropdownButton,
        changeChartTypeButtons,
        updateViewButton
    }
}