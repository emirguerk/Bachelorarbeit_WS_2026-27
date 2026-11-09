import { ChartType } from "../../shared/enums/chartTypeEnum"
import { UseCase } from "../../shared/enums/useCaseEnum"
import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getAppState } from "../../shared/state/AppState"
import { headerEvents } from "../functions/headerEvents"

class HeaderCommandBarComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = this.getCommandBarHtml()

        headerEvents()
    }

    private getCommandBarHtml(){
        
        if(getAppState().currentWorkflowStep === WorkflowStep.INSERT_CHART || getAppState().currentWorkflowStep === WorkflowStep.SAVE_CHART){
            return ``
        }

        const host = getAppState().host
        const currentLink = this.getCurrentHelpLinkAnchor()
        const currentChartType = getAppState().chartType

        if(getAppState().currentWorkflowStep === WorkflowStep.EDIT_TABLE)
            return `
                <nav>
                    <a class="link" href="${host}/help.html${currentLink}" target="_blank">Need Help?</a>
                </nav>
                <ul>
                    <li><button id="update-view-button" class="button primary-button">Update View</button></li>
                </ul>
            `

        return `
                <nav>
                    <a class="link" href="${host}/help.html${currentLink}" target="_blank">Need Help?</a>
                </nav>
                <ul>
                    <li>
                        <button class="button primary-button">Chart-type: <span id="chart-type">${currentChartType}</span></button>
                        <ul class="dropdown">
                            <li><button class="change-chart-type button primary-button" data-chart-type="${ChartType.BAR}">
                                <img src="${host}/assets/icons/bar-white-icon.svg" alt="bar-icon">
                                <span>Bar</span>
                            </button></li>
                            <li><button class="change-chart-type button primary-button" data-chart-type="${ChartType.DONUT}">
                                <img src="${host}/assets/icons/donut-white-icon.svg" alt="donut-icon">
                                <span>Donut</span>
                            </button></li>
                            <li><button class="change-chart-type button primary-button" data-chart-type="${ChartType.LINE}">
                                <img src="${host}/assets/icons/line-white-icon.svg" alt="line-icon">
                                <span>Line</span>
                            </button></li>
                        </ul>
                    </li>
                </ul>
            `
    }

    private getCurrentHelpLinkAnchor(): string{
        const currentUseCase = getAppState().currentUseCase
        const currentWorkflowStep = getAppState().currentWorkflowStep

        switch(true){
            case currentUseCase === UseCase.CREATE_NEW_CHART && currentWorkflowStep === WorkflowStep.EDIT_TABLE:
                return "#edit-table-section"
            case currentUseCase === UseCase.CREATE_NEW_CHART && currentWorkflowStep === WorkflowStep.EDIT_CHART:
                return "#edit-chart-section"
            case currentUseCase === UseCase.UPDATE_CHART_TABLE:
                return "#edit-table-section"
            case currentUseCase === UseCase.UPDATE_CHART_FORMAT:
                return "#edit-chart-section"
            default:
                return ''
        }
    }
}

customElements.define('header-command-bar', HeaderCommandBarComponent)