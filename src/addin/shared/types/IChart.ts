import { IChartData } from "./IChartData";
import { ISpecificChartOptions } from "./ISpecificChartOptions";

export interface IChart{
    getChartId: () => string
    setTitle: (newTitle: string) => void
    getTitle: () => string
    setDescription: (newDescription: string) => void
    getDescription: () => string
    getChartData: () => IChartData[]
    setChartData: (newChartData: IChartData[]) => void
    setSpecificChartOptions: (newSpecificChartOptions: ISpecificChartOptions) => void
    getSpecificChartOptions: () => ISpecificChartOptions
    initChartView: () => Promise<void> 
    destroyChart: () => void
    generateBase64: () => Promise<string | undefined>
}