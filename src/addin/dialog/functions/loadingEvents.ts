import { UseCase } from "../../shared/enums/useCaseEnum"
import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getAppState, setWorkflowStep } from "../../shared/state/AppState"
import { refreshView } from "./refreshView"

let intervalId: ReturnType<typeof setInterval>

export function loadingEvents(){
    addLoadingView()
    addCancelButtonEvent()
}

function addCancelButtonEvent(){
    const { cancelButton } = getOfficeDialogHtmlButtons()
    const currentUseCase = getAppState().currentUseCase

    if(cancelButton)
        cancelButton.addEventListener('click', () => {
            switch(currentUseCase){
                case UseCase.UPDATE_CHART_TABLE:
                    setWorkflowStep(WorkflowStep.EDIT_TABLE)
                    refreshView()
                    return
                case UseCase.UPDATE_CHART_FORMAT:
                    setWorkflowStep(WorkflowStep.EDIT_CHART)
                    refreshView()
                    return
                default:
                    setWorkflowStep(WorkflowStep.EDIT_CHART)
                    refreshView()
                    return
            }
        })
}

export function clearLoadingInterval(){
    clearInterval(intervalId)
}

function addLoadingView(){
    const { points } = getOfficeDialogHtmlButtons()
    intervalId = setInterval(() => {
        points.textContent.length === 3 
          ? points.textContent = '.'      
          : points.textContent += '.'
    }, 500)
}


function getOfficeDialogHtmlButtons(){
    const points = document.querySelector('#point-state') as HTMLElement
    const cancelButton = document.querySelector('#cancle-button')

    return {
        points,
        cancelButton
    }
}