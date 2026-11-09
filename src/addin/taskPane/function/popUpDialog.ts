export function showPopUpDialog(message: string){
    const { popUpElement } = getPopUpElement()

    popUpElement.textContent = message
    popUpElement.classList.add('show-pop-up')

    setTimeout(() => {
        popUpElement.textContent = ''
        popUpElement.classList.remove('show-pop-up')
        window.location.reload()
    }, 4000)
}

function getPopUpElement(){
    const popUpElement = document.querySelector('.pop-up') as HTMLElement

    return{
        popUpElement
    }
}