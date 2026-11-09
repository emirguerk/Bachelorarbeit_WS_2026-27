import { clearLoadingInterval, loadingEvents } from "../functions/loadingEvents"
import { officeDialogEvents } from "../functions/officeDialogEvents"

class LoadingComponent extends HTMLElement {
    private timerId: ReturnType<typeof setTimeout> | null = null

    connectedCallback() {
        const type = this.getAttribute('type') as string

        this.innerHTML = this.getHtmlContent(type)

        loadingEvents()
        
        this.timerId = setTimeout(() => {
            officeDialogEvents(type)
        } , 5000)
    }

    disconnectedCallback() {
        if(this.timerId)
            clearTimeout(this.timerId)
        
        clearLoadingInterval()
    }

    private getHtmlContent(type: string): string {
        if(type === "insert"){
            return `
                <div>Inserting <span id="point-state">.</span></div>
                <button id="cancle-button" class="button primary-button">Cancel</button>
            `
        } else if(type === "save"){
            return `
                <div>Saving <span id="point-state">.</span></div>
                <button id="cancle-button" class="button primary-button">Cancel</button>
            `
        }

        return `<div>Loading <span id="point-state">.</span></div>`
    }
}

customElements.define('loading-view', LoadingComponent)