import { ChartType } from "../../shared/enums/chartTypeEnum";
import { UseCase } from "../../shared/enums/useCaseEnum";
import { WorkflowStep } from "../../shared/enums/workflowStepEnum";
import { IAppInitialState } from "../../shared/types/IAppState";
import { dispalyDialog } from "../function/displayDialog";
import { v4 as uuid } from "uuid"

export function initCreateChartDialog(){ 
    const createNewChartDialogButton = document.querySelector('#new-chart-dialog-button') as HTMLButtonElement

    createNewChartDialogButton.addEventListener('click', async () => { 
        const initAppState : IAppInitialState = {
            host: process.env.HOST,
            currentUseCase: UseCase.CREATE_NEW_CHART,
            currentWorkflowStep: WorkflowStep.EDIT_TABLE,
            chartId: uuid(),
            chartTitle: '',
            chartDescription: '',
            chartData: [
                { tableHead: 'Beispiel 1', tableData: [1, 2] }, 
                { tableHead: 'Beispiel 2', tableData: [1, 2] }, 
                { tableHead: 'Beispiel 3', tableData: [1, 2] }
            ],
            chartType: ChartType.BAR,
            specificChartOptions: { horizontal: false }
        }    

        dispalyDialog(initAppState) 
    })
}

