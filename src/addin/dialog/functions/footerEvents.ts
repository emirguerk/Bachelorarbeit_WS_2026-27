import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { getChartInstance, setChartAsBase64, setWorkflowStep } from "../../shared/state/AppState"
import { refreshView } from "./refreshView"

export function footerEvents(){
    addNextButtonEvent()
    addBackButtonEvent()
    addInsertButtonEvent()
    addSaveButtonEvent()
}

export function disableNextButton(){
    const { nextButton } = getButtonElements()
    if(nextButton){
        (nextButton as HTMLButtonElement).disabled = true
    }
}

function addNextButtonEvent(){
    const { nextButton } = getButtonElements()        

    if(nextButton) {
        nextButton.addEventListener('click', () => {
            setWorkflowStep(WorkflowStep.EDIT_CHART)
            refreshView()
        })
    }
}

function addBackButtonEvent(){
    const { backButton } = getButtonElements()

    if(backButton){
        backButton.addEventListener('click', () => {
            setWorkflowStep(WorkflowStep.EDIT_TABLE)
            refreshView()
        })
    }
}

function addInsertButtonEvent(){
    const { inserButton } = getButtonElements()
    const chartInstance = getChartInstance()

    if(inserButton){
        inserButton.addEventListener('click', () => {
            chartInstance.generateBase64().then((value) => {
                setChartAsBase64(value)
                setWorkflowStep(WorkflowStep.INSERT_CHART)
                refreshView()
            })
        })
    }
}

function addSaveButtonEvent(){
    const { saveButton } = getButtonElements()
    const chartInstance = getChartInstance()

    if(saveButton){
        saveButton.addEventListener('click', () => {
            chartInstance.generateBase64().then((value) => {
                setChartAsBase64(value)
                setWorkflowStep(WorkflowStep.SAVE_CHART)
                refreshView()
            })
        })
    }
}

function getButtonElements(){
    const backButton = document.querySelector('#back-button')
    const nextButton = document.querySelector('#next-button')
    const inserButton = document.querySelector('#insert-button')
    const saveButton = document.querySelector('#save-button')

    return {
        backButton,
        nextButton,
        inserButton,
        saveButton
    }
}