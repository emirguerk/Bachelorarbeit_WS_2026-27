import { addMessageDialogEvents } from "../functions/messageDialogEvents"

class MessageDialogComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div>
                <h1>Error</h1>
                <p>Only whole numbers are allowed. Please avoid letters and special characters.</p>
                <div id="button-container">
                    <button id="error-ok-button" class="button primary-button">Ok</button>
                </div>
            </div>
        `

        addMessageDialogEvents()
    }
}

customElements.define('message-dialog', MessageDialogComponent)