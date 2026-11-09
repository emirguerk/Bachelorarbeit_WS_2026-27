import { UseCase } from "../../shared/enums/useCaseEnum"
import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getAppState } from "../../shared/state/AppState"
import { footerEvents } from "../functions/footerEvents"

class FooterCommandBarComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = this.getHtmlContent()

        footerEvents()
    }

    private getHtmlContent(): string {
            const appState = getAppState() 
    
            switch(appState.currentWorkflowStep){
                case WorkflowStep.EDIT_TABLE:
                    if(appState.currentUseCase === UseCase.UPDATE_CHART_TABLE){
                        return `<button id="save-button" class="button primary-button">Save</button>`
                    }

                    return `
                        <button id="back-button" class="button primary-button" disabled>Back</button>
                        <button id="next-button" class="button primary-button">Next</button>
                    `
                case WorkflowStep.EDIT_CHART:
                    if(appState.currentUseCase === UseCase.UPDATE_CHART_FORMAT){
                        return `<button id="save-button" class="button primary-button">Save</button>`
                    }

                    return `
                        <button id="back-button" class="button primary-button">Back</button>
                        <button id="insert-button" class="button primary-button">Insert</button>
                    `
                case WorkflowStep.INSERT_CHART:
                case WorkflowStep.SAVE_CHART:
                default:
                    return ``
            }
        }
}

customElements.define('footer-command-bar', FooterCommandBarComponent)