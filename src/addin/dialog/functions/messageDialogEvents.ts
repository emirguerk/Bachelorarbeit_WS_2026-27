export function addMessageDialogEvents(){
    hideErrorMessageDialog()
}

export function showErrorMessageDialog(){
    const { messageDialogElement } = getMessageDialogElements()

    messageDialogElement?.classList.add('message-dialog-is-active')
}

function hideErrorMessageDialog(){
    const { messageDialogElement, okButton } = getMessageDialogElements()

    okButton?.addEventListener('click', () => {
        messageDialogElement?.classList.remove('message-dialog-is-active')
    })
}

function getMessageDialogElements(){
    const messageDialogElement = document.querySelector('message-dialog')
    const okButton = document.querySelector('message-dialog button')

    return {
        messageDialogElement,
        okButton
    }
}