import { initDialogComponents } from "./init/initDialogComponents"
import { initDialogStyles } from "./init/initDialogStyles"
import { initLoading } from "./init/initLoading"
import { initOfficeDialog } from "./init/initOfficeDialog"

Office.onReady().then(() => {
    initLoading()
    initDialogStyles()
    initDialogComponents()
    
    setTimeout(() => { initOfficeDialog()}, 3000)
})
