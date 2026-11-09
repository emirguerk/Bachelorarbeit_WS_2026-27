import { initCreateChartDialog } from "./init/initCreateChartDialog"
import { initTaskPane } from "./init/initTaskPane"
import { initTaskPaneStyles } from "./init/initTaskPaneStyles"
import { initUpdateChartFormatDialog } from "./init/initUpdateChartFormatDialog"
import { initUpdateChartTableDialog } from "./init/initUpdateChartTableDialog"

Office.onReady().then(() => {
    initTaskPaneStyles()
    initTaskPane()
    initCreateChartDialog()
    initUpdateChartTableDialog()
    initUpdateChartFormatDialog()
})