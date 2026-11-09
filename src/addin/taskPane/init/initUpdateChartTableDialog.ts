import { ChartType } from "../../shared/enums/chartTypeEnum"
import { UseCase } from "../../shared/enums/useCaseEnum"
import { WorkflowStep } from "../../shared/enums/workflowStepEnum"
import { IAppInitialState } from "../../shared/types/IAppState"
import { decodeBase64 } from "../function/decodeBase64"
import { dispalyDialog } from "../function/displayDialog"
import { getChartIdFromImageSelection, getCustomXml } from "../../shared/functions/officeDialogEvents"
import { showPopUpDialog } from "../function/popUpDialog"

export function initUpdateChartTableDialog(){ 
    const updateChartTableDialogButton = document.querySelector('#update-chart-table-dialog-button') as HTMLButtonElement

    updateChartTableDialogButton.addEventListener('click', () => {
        getChartIdFromImageSelection().then(async (id) => {
            if(id === ''){
                showPopUpDialog('Something went wrong. Make sure to select a chart first')
                return
            }
                        
            const xmlPart = await getCustomXml(id)

            if(xmlPart === null) 
                throw new Error()

            const data = decodeBase64(xmlPart)

            const initAppState: IAppInitialState = {
                host: process.env.HOST,
                currentUseCase: UseCase.UPDATE_CHART_TABLE,
                currentWorkflowStep: WorkflowStep.EDIT_TABLE,
                chartId: id,
                chartTitle: data.chartTitle,
                chartDescription: data.chartDescription,
                chartData: data.chartData,
                chartType: data.chartType,
                specificChartOptions: data.specificChartOPtions
            } 

            updateChartTableDialogButton.addEventListener('click', async () => { 
                dispalyDialog(initAppState) 
            })
        }).catch(() => {
            console.error('ERROR')
        })
    })
}

