import { UseCase } from "../../shared/enums/useCaseEnum"
import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getAppState } from "../../shared/state/AppState"

export function statusBarEvents(){
    addProgressEvent()
}

function addProgressEvent(){
    const { statusBar, firstListElement, secondListElement, thirdListElement } = getStatusBarElements()
    const currentUseCase = getAppState().currentUseCase
    const currentWorkflowStep = getAppState().currentWorkflowStep

    if(currentUseCase == UseCase.UPDATE_CHART_TABLE || currentUseCase == UseCase.UPDATE_CHART_FORMAT){
        statusBar.style.setProperty('--progress-value', '100%');
        return
    }

    switch(currentWorkflowStep){
        case WorkflowStep.EDIT_TABLE:
            statusBar.style.setProperty('--progress-value', '33.33%');
            if(firstListElement) (firstListElement as HTMLElement).style.fontWeight = 'var(--font-weight-semiBold)';
            if(secondListElement) (secondListElement as HTMLElement).style.fontWeight = 'var(--font-weight-regular)';
            if(thirdListElement) (thirdListElement as HTMLElement).style.fontWeight = 'var(--font-weight-regular)';
            break
        case WorkflowStep.EDIT_CHART:
            statusBar.style.setProperty('--progress-value', '66.66%');
            if(firstListElement) (firstListElement as HTMLElement).style.fontWeight = 'var(--font-weight-semiBold)';
            if(secondListElement) (secondListElement as HTMLElement).style.fontWeight = 'var(--font-weight-semiBold)';
            if(thirdListElement) (thirdListElement as HTMLElement).style.fontWeight = 'var(--font-weight-regular)';
            break
        default:
            statusBar.style.setProperty('--progress-value', '100%');
            if(firstListElement) (firstListElement as HTMLElement).style.fontWeight = 'var(--font-weight-semiBold)';
            if(secondListElement) (secondListElement as HTMLElement).style.fontWeight = 'var(--font-weight-semiBold)';
            if(thirdListElement) (thirdListElement as HTMLElement).style.fontWeight = 'var(--font-weight-regular)';
            break
    }


}

function getStatusBarElements(){
    const statusBar = document.querySelector('status-bar') as HTMLElement
    const firstListElement = document.querySelector('status-bar ol li:nth-child(1)')
    const secondListElement = document.querySelector('status-bar ol li:nth-child(2)')
    const thirdListElement = document.querySelector('status-bar ol li:nth-child(3)')

    return {
        statusBar,
        firstListElement,
        secondListElement,
        thirdListElement
    }
}