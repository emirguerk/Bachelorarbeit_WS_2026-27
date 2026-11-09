import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getAppState } from "../../shared/state/AppState"
import { initLoading } from "../init/initLoading"

class ContentComponent extends HTMLElement {
    connectedCallback() {
        const appState = getAppState()

        if(appState.currentWorkflowStep == WorkflowStep.INSERT_CHART || appState.currentWorkflowStep == WorkflowStep.SAVE_CHART){
            initLoading(appState.currentUseCase)
            return
        }

        this.innerHTML = this.getHtmlContent()
    }

    private getHtmlContent(): string {
        const appState = getAppState()

        switch(appState.currentWorkflowStep){
            case WorkflowStep.EDIT_TABLE:
                return `
                    <table-view></table-view>
                    <chart-view class="${appState.isZoomActiv ? 'zoom' : ''}"><chart-view/>
                `
            case WorkflowStep.EDIT_CHART:
                return `
                    <customize-chart-view></customize-chart-view>
                    <chart-view class="${appState.isZoomActiv ? 'zoom' : ''}"><chart-view/>
                `
            default:
                return ``
        }
    }
}

customElements.define('content-view', ContentComponent)