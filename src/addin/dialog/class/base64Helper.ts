import { ChartType } from "../../shared/enums/chartTypeEnum";
import { getAppState, getChartInstance } from "../../shared/state/AppState";
import { IBase64 } from "../../shared/types/IBase64";
import { toBase64 } from 'js-base64';

export class Base64Helper implements IBase64{

    public createChartDataAsBase64(): string {
        const chartInstance = getChartInstance()
        const chartTitle = chartInstance.getTitle()
        const chartDescription = chartInstance.getDescription()
        const chartData = chartInstance.getChartData()
        const chartType = getAppState().chartType as ChartType
        const specificChartOptions = chartInstance.getSpecificChartOptions()

        return toBase64(JSON.stringify({
            chartTitle: chartTitle,
            chartDescription: chartDescription,
            chartData: chartData,
            chartType: chartType,
            specificChartOPtions: specificChartOptions
        }))
    }
}