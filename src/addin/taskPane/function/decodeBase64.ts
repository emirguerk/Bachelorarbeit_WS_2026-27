import { decode } from "js-base64";
import { IChartData } from "../../shared/types/IChartData";
import { ISpecificChartOptions } from "../../shared/types/ISpecificChartOptions";
import { ChartType } from "../../shared/enums/chartTypeEnum";

export function decodeBase64(base64: string)
: {
    chartTitle: string, 
    chartDescription: string, 
    chartData: IChartData[], 
    chartType: ChartType,
    specificChartOPtions: ISpecificChartOptions
} {
    return JSON.parse(decode(base64))
}