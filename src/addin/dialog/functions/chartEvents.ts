import { getAppState, getChartInstance, setIsZoomActive } from "../../shared/state/AppState";
import { refreshView } from "./refreshView";

export function chartEvents(){
    const chartInstance = getChartInstance()
    chartInstance.initChartView()
    addZoomEvent()
}

function addZoomEvent(){
    const { zoomButton } = getChartHtmlElements()
    const appState = getAppState()

    if(appState.isZoomActiv)
        zoomButton.style.backgroundImage = "url('/assets/icons/zoom-out-icon.svg')";

    zoomButton.addEventListener('click', () => {
        setIsZoomActive(appState.isZoomActiv ? false : true)
        refreshView()
    })
}

function getChartHtmlElements(){
    const zoomButton = document.querySelector('#zoom-button') as HTMLElement

    return {
        zoomButton
    }
}