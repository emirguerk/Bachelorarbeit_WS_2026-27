import { ChartType } from "../enums/chartTypeEnum";
import { UseCase } from "../enums/useCaseEnum";
import { WorkflowStep } from "../enums/workflowStepEnum";
import { IChart } from "./IChart";
import { IBase64 } from "./IBase64";
import { IChartData } from "./IChartData";
import { ISpecificChartOptions } from "./ISpecificChartOptions";

export interface IAppState {
    host?: string
    currentUseCase?: UseCase
    currentWorkflowStep?: WorkflowStep
    base64HelperInstance?: IBase64
    chartInstance?: IChart
    chartType?: ChartType
    chartAsBase64?: string
    isZoomActiv: boolean
}

export interface IAppInitialState {
    host: string | undefined
    currentUseCase: UseCase
    currentWorkflowStep: WorkflowStep
    chartId: string
    chartTitle: string
    chartDescription: string
    chartData: IChartData[]
    chartType: ChartType
    specificChartOptions: ISpecificChartOptions
}