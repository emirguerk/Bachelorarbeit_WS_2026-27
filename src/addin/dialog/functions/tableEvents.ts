import { getAppState, getChartInstance } from "../../shared/state/AppState";
import { IChartData } from "../../shared/types/IChartData";
import { disableNextButton } from "./footerEvents";
import { showErrorMessageDialog } from "./messageDialogEvents";
import { refreshView } from "./refreshView";

export function tableEvents(){
    addTableRowEvent()
    addTableColumnRowEvent()
    removeTableRowEvent()
    removeTableColumnEvenet()
    addTableDataInputEvent()
    addTableHeadInputEvent()
}

function addTableColumnRowEvent(){
    const { addTableColumnButton } = getTableElements()

    const host = getAppState().host
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()
    const rowCount = Math.max(...chartData.map(col => col.tableData.length));

    addTableColumnButton.style.backgroundImage = `url('${host}/assets/icons/table-add-icon.svg')`

    addTableColumnButton.addEventListener('click', () => {
        const newChartData :IChartData = {
            tableHead: 'Beispiel X',
            tableData: Array.from({ length: rowCount }).map(() => 0)
        }

        chartData.push(newChartData)
        chartInstance.setChartData(chartData)
        refreshView()
    })
}

function removeTableColumnEvenet(){
    const { removeTableColumnButtons } = getTableElements()

    const host = getAppState().host
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()

    removeTableColumnButtons.forEach((removeButton, index) => {
        (removeButton as HTMLButtonElement).style.backgroundImage = `url('${host}/assets/icons/table-delete-icon.svg')`

        removeButton.addEventListener('click', () => {
            const newChartData = chartData.filter((_, dataValueIndex) => dataValueIndex !== index + 1)

            chartInstance.setChartData(newChartData)
            refreshView()
        })
    })
}

function addTableRowEvent(){
    const { addTableRowButton } = getTableElements()

    const host = getAppState().host
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()

    addTableRowButton.style.backgroundImage = `url('${host}/assets/icons/table-add-icon.svg')`

    addTableRowButton.addEventListener('click', () => {
        const newChartData = chartData.map((data) : IChartData => {
            data.tableData.push(0)

            return {
                tableHead: data.tableHead,
                tableData: data.tableData
            }
        })

        chartInstance.setChartData(newChartData)
        refreshView()
    })
}

function removeTableRowEvent(){
    const { removeTableRowButtons } = getTableElements()

    const host = getAppState().host
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()

    removeTableRowButtons.forEach((removeButton, index) => {
        (removeButton as HTMLButtonElement).style.backgroundImage = `url('${host}/assets/icons/table-delete-icon.svg')`

        removeButton.addEventListener('click', () => {
            const newChartData = chartData.map((data) : IChartData => {
                return {
                    tableHead: data.tableHead,
                    tableData: data.tableData.filter((_, dataValueIndex) => dataValueIndex !== index + 1)
                }
            })

            chartInstance.setChartData(newChartData)
            refreshView()
        })
    })
}

function addTableDataInputEvent(){
    const { tableDataInputs } = getTableElements()
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()

    tableDataInputs.forEach((inputElement) => {
        inputElement.addEventListener('invalid', () => { 
            disableNextButton()
            showErrorMessageDialog()
        })

        inputElement.addEventListener('change', (event) => {
            const target = event.target as HTMLInputElement
            
            if(!target.checkValidity()){
                return
            }

            const value = parseInt(target.value)
            const colIndex = parseInt(target.dataset.colIndex as string)
            const rowIndex = parseInt(target.dataset.rowIndex as string)
            
            chartData[colIndex].tableData[rowIndex] = value
            const newChartData = chartData
            
            chartInstance.setChartData(newChartData)
            refreshView()
        })
    })
}

function addTableHeadInputEvent(){
    const { tableHeadInputs } = getTableElements()
    const chartInstance = getChartInstance()
    const chartData: IChartData[] = chartInstance.getChartData()

    tableHeadInputs.forEach((inputElement, index) => {
        inputElement.addEventListener('invalid', () => { 
            console.error('ERROR')
        })

        inputElement.addEventListener('change', (event) => {
            const target = event.target as HTMLInputElement
            
            if(!target.checkValidity()){
                return
            }

            const value = target.value
            chartData[index].tableHead = value
            const newChartData = chartData

            chartInstance.setChartData(newChartData)
            refreshView()
        })
    })
}

function getTableElements() {
    const addTableRowButton = document.querySelector('#add-table-row-button') as HTMLElement
    const addTableColumnButton = document.querySelector('#add-table-column-button') as HTMLElement

    const removeTableRowButtons = document.querySelectorAll('.remove-table-row-button') as NodeList
    const removeTableColumnButtons = document.querySelectorAll('.remove-table-column-button') as NodeList

    const tableDataInputs = document.querySelectorAll('.tableDataInput') as NodeList
    const tableHeadInputs = document.querySelectorAll('thead input') as NodeList

    return {
        addTableRowButton,
        addTableColumnButton,
        removeTableRowButtons,
        removeTableColumnButtons,
        tableDataInputs,
        tableHeadInputs
    }
}