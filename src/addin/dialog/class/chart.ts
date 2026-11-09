import ApexCharts, { ApexOptions } from "apexcharts";
import { IChart } from "../../shared/types/IChart";
import { IChartData } from "../../shared/types/IChartData";
import { getAppState } from "../../shared/state/AppState";
import { ChartType } from "../../shared/enums/chartTypeEnum";
import { IBarOptions, IDonutOptions, ILineOptions, ISpecificChartOptions } from "../../shared/types/ISpecificChartOptions";
import { LineChartCurve } from "../../shared/enums/lineChartCurveEnum";

export class Chart implements IChart{
    private _id: string
    private _title: string
    private _description: string
    private _chartData: IChartData[]
    private _specificChartOptions: ISpecificChartOptions
    private _apexChartsInstance?: ApexCharts

    constructor(id: string, title: string, description: string, chartData: IChartData[], specificChartOPtions: ISpecificChartOptions){
        this._id = id
        this._title = title
        this._description = description
        this._chartData = chartData
        this._specificChartOptions = specificChartOPtions
    }

    public getChartId = () => this._id

    public setTitle(newTitle: string){
        this._title = newTitle
    }

    public getTitle = () => {        
        return this._title
    }

    public setDescription(newDescription: string){
        this._description = newDescription
    }

    public getDescription = () => this._description

    public getChartData(): IChartData[]{
        return this._chartData
    }

    public setChartData(newChartData: IChartData[]){
        this._chartData = newChartData
    }

    public setSpecificChartOptions(newSpecificChartOptions: ISpecificChartOptions){
        this._specificChartOptions = newSpecificChartOptions
    }

    public getSpecificChartOptions = () => this._specificChartOptions

    public async initChartView(){
        const targetElement = document.querySelector('#chart') as HTMLElement
        this._apexChartsInstance = new ApexCharts(targetElement, this.getApexChartOptions())
        await this._apexChartsInstance.render()
    }

    public destroyChart(){
        this._apexChartsInstance?.destroy()
    } 

    public async generateBase64(): Promise<string | undefined>{  
        const value = await this._apexChartsInstance?.dataURI()

        if (!value || !("imgURI" in value)) 
            return undefined

        const imgURI = value.imgURI;
        const base64 = imgURI.split(",")[1]
        
        return base64
    }

    private getApexChartOptions(): ApexOptions {
        const currentChartType = getAppState().chartType

        switch(currentChartType){
            case ChartType.DONUT:
                return this.getApexDonutChartOptions()
            case ChartType.LINE:
                return this.getApexLineChartOptions()
            default:
                return this.getApexBarChartOptions()
        }
    }

    private getApexBarChartOptions(): ApexOptions {        
        const categories = this._chartData.map(col => col.tableHead)

        const rowCount = Math.max(...this._chartData.map(col => col.tableData.length))

        const series = Array.from({ length: rowCount }).map((_, rowIndex) => {
            return {
                name: `Datarow ${rowIndex + 1}`,
                data: this._chartData.map(col => col.tableData[rowIndex] ?? 0)
            }
        })

        const getSpecificChartOptions = this._specificChartOptions as IBarOptions

        const isZoomActiv = getAppState().isZoomActiv

        return {
            series: series,
            chart: {
                type: 'bar',
                width: isZoomActiv ? '100%' : 520,
                height: isZoomActiv ? '100%' : 320,
                toolbar: { show: false }
            },
            title: {
                text: this._title,
                align: 'center',
                style: {
                    fontWeight: 'bold',
                    color: '#333'
                }
            },
            subtitle:{
                text: this._description,
                align: 'center',
                style: {
                    fontWeight: 'normal',
                    color: '#333'
                }
            },
            plotOptions: {
                bar: { 
                    horizontal: getSpecificChartOptions.horizontal ?? false
                }
            },
            dataLabels: {
                enabled: false // Keine Zahlen im Balken
            },
            xaxis: {
                categories: categories // ['Q1', 'Q2', 'Q3', 'Q4']
            },
            yaxis: {
                min: 0,
                tickAmount: 5
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center'
            }
        }
    }

    private getApexDonutChartOptions(): ApexOptions {
        const labels = this._chartData.map(col => col.tableHead)

        const series = this._chartData.map(col => col.tableData[0] ?? 0)

        const getSpecificChartOptions = this._specificChartOptions as IDonutOptions

        const isZoomActiv = getAppState().isZoomActiv

        return {
            chart: {
                type: 'donut',
                width: isZoomActiv ? '100%' : 500,
                height: isZoomActiv ? '100%' : 320,
            },
            title: {
                text: this._title,
                align: 'center',
                style: {
                    fontWeight: 'bold',
                    color: '#333'
                }
            },
            subtitle:{
                text: this._description,
                align: 'center',
                style: {
                    fontWeight: 'normal',
                    color: '#333'
                }
            },
            series: series, // Array von Zahlen: [100, 150, 120, 200]
            labels: labels, // Array von Strings: ['Q1', 'Q2', 'Q3', 'Q4']
            
            stroke: {
                show: true,
                colors: ['#ffffff'], // Weißer Rahmen zwischen den Segmenten
                width: 1
            },
            dataLabels: {
                enabled: false // Ausblenden der Prozentwerte im Ring (wie bei Excel)
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                fontSize: '13px',
                markers: {
                    shape: 'square',
                }
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '50%',
                        labels: {
                            show: getSpecificChartOptions.showTotal ?? false,
                            total: {
                                show: getSpecificChartOptions.showTotal ?? false
                            }
                        }
                    }
                }
            }
        }
    }

    private getApexLineChartOptions(): ApexOptions {
        const categories = this._chartData.map(col => col.tableHead)

        const rowCount = Math.max(...this._chartData.map(col => col.tableData.length))

        // 3. Zeilen zu Datenreihen umwandeln
        const series = Array.from({ length: rowCount }).map((_, rowIndex) => {
            return {
                name: `Datenreihen${rowIndex + 1}`,
                data: this._chartData.map(col => col.tableData[rowIndex] ?? 0)
            };
        })

        const getSpecificChartOptions = this._specificChartOptions as ILineOptions

        const isZoomActiv = getAppState().isZoomActiv
        
        return {
            chart: {
                type: 'line',
                width: isZoomActiv ? '100%' : 500,
                height: isZoomActiv ? '100%' : 320,
                toolbar: { show: false }
            },
            series: series,
            title: {
                text: this._title,
                align: 'center',
                style: {
                    fontWeight: 'bold',
                    color: '#333'
                }
            },
            subtitle:{
                text: this._description,
                align: 'center',
                style: {
                    fontWeight: 'normal',
                    color: '#333'
                }
            },
            stroke: {
                curve: getSpecificChartOptions.curve ?? LineChartCurve.STRAIGHT,
                width: 3          // Liniendicke wie im Bild
            },
            markers: {
                size: 0            // Keine Markierungspunkte auf den Knoten
            },
            xaxis: {
                categories: categories
            },
            yaxis: {
                min: 0,
                tickAmount: 5
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                markers: {
                    shape: 'square',
                }
            }
        };
    }
}