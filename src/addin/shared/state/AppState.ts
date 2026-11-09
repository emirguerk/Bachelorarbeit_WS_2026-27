import { Chart } from "../../dialog/class/chart";
import { Base64Helper } from "../../dialog/class/base64Helper";
import { ChartType } from "../enums/chartTypeEnum";
import { UseCase } from "../enums/useCaseEnum";
import { WorkflowStep } from "../enums/workflowStepEnum";
import { IAppInitialState, IAppState } from "../types/IAppState";
import { IChart } from "../types/IChart";
import { IBase64 } from "../types/IBase64";

let state: IAppState = {
  host: undefined,
  currentUseCase: undefined,
  currentWorkflowStep: undefined,
  base64HelperInstance: undefined,
  chartInstance: undefined,
  chartType: undefined,
  chartAsBase64: undefined,
  isZoomActiv: false
}

export const setUseCase = (useCase: UseCase) => {
  state.currentUseCase = useCase
}

export const setWorkflowStep = (workflowStep: WorkflowStep) => {
  state.currentWorkflowStep = workflowStep
}

export const setAppState = (initAppState: IAppInitialState) => {
  state = { 
    ...initAppState, 
    chartInstance: new Chart(
      initAppState.chartId,
      initAppState.chartTitle, 
      initAppState.chartDescription, 
      initAppState.chartData,
      initAppState.specificChartOptions
    ),
    base64HelperInstance: new Base64Helper(),
    isZoomActiv: false  
  }
}

export const setChartType = (chartType: ChartType) => {
  state.chartType = chartType
}

export const setChartAsBase64 = (newChartAsBase64?: string) => {
  state.chartAsBase64 = newChartAsBase64
}

export const setIsZoomActive = (newValue: boolean) => {
  state.isZoomActiv = newValue
}

export const getAppState = (): Readonly<IAppState> => state

export const getChartInstance = (): IChart => state.chartInstance as IChart

export const getBase64HelperInstance = (): IBase64 => state.base64HelperInstance as IBase64