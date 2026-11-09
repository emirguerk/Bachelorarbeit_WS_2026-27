import { UseCase } from "../../shared/enums/useCaseEnum"
import { getAppState } from "../../shared/state/AppState"
import { statusBarEvents } from "../functions/statusBarEvents"

class StatusBarComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = this.getHtmlContent()

        statusBarEvents()
    }

    private getHtmlContent(){
        const currentUseCase = getAppState().currentUseCase

        switch(currentUseCase){
            case UseCase.UPDATE_CHART_TABLE:
                return `
                    <ol>
                        <li>Edit Table</li>
                    </ol>
                `
            case UseCase.UPDATE_CHART_FORMAT:
                return `
                    <ol>
                        <li>Edit Chart</li>
                    </ol>
                `
            default:
                return `
                    <ol>
                        <li>Edit Table</li>
                        <li>Edit Chart</li>
                        <li>Insert Chart</li>
                    </ol>
                `
        }
    }
}

customElements.define('status-bar', StatusBarComponent)