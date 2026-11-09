import { LineChartCurve } from "../enums/lineChartCurveEnum"

export interface IBarOptions {
    horizontal?: boolean
}

export interface IDonutOptions {
    showTotal?: boolean
}
                

export interface ILineOptions {
    curve?: LineChartCurve
}

export type ISpecificChartOptions = IBarOptions | IDonutOptions | ILineOptions