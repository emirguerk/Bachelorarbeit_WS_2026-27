import { getChartInstance } from "../../shared/state/AppState";
import { IChartData } from "../../shared/types/IChartData";
import { tableEvents } from "../functions/tableEvents";

class TableComponent extends HTMLElement {
    connectedCallback() {
        this.initTable();

        tableEvents()
    }

    private initTable() {
        const chartInstance = getChartInstance();
        const chartData: IChartData[] = chartInstance.getChartData();

        const columnCount = chartData.length;
        const rowCount = Math.max(...chartData.map(col => col.tableData.length));

        const topButtonsRow = `
            <tr>
                <th></th>
                <th></th>
                ${chartData.map((_, index) => {
                    return index === columnCount - 1
                        ? `<th><button id="add-table-column-button"></button></th>`
                        : `<th><button class="remove-table-column-button"></button></th>`;
                }).join('')}
            </tr>`;

        const headerRow = `
            <tr>
                <th></th>
                ${chartData.map(col => `<th><input type="text" value="${col.tableHead}" required /></th>`).join('')}
                <th></th>
            </tr>`;

        const bodyRows = Array.from({ length: rowCount }).map((_, rowIndex) => {
            const rowActionButton = rowIndex > 0
                ? `<button class="remove-table-row-button"></button>`
                : '';

            const cells = chartData
                .map((col, colIndex) => `<td>
                                                <input 
                                                    type="number" 
                                                    class="tableDataInput"
                                                    min="0"
                                                    data-col-index="${colIndex}"
                                                    data-row-index="${rowIndex}"
                                                    value="${col.tableData[rowIndex]}"
                                                    required
                                                />
                                        </td>`
                )
                .join('');

            return `
                <tr>
                    <th>${rowActionButton}</th>
                    ${cells}
                    <td></td>
                </tr>`;
        }).join('');

        const footerRow = `
            <tr>
                <td><button id="add-table-row-button"></button></td>
                ${Array.from({ length: columnCount + 1 }).map(() => '<td></td>').join('')}
            </tr>`;

        this.innerHTML = `
            <table>
                <thead>
                    ${topButtonsRow}
                    ${headerRow}
                </thead>
                <tbody>
                    ${bodyRows}
                </tbody>
                <tfoot>
                    ${footerRow}
                </tfoot>
            </table>
        `;
    }
}

customElements.define('table-view', TableComponent);
