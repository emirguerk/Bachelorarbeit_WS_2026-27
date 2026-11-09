import { getAppState, getBase64HelperInstance, getChartInstance, } from "../../shared/state/AppState"
import { IOfficeMessageDialog } from "../../shared/types/IOfficeMessageDialog";

export function officeDialogEvents(type: string){
    const chartInstance = getChartInstance()

    if(type === "insert"){
        addInsertDialogEvent().then((value) => {
            const message: IOfficeMessageDialog = { type: "INSERT", success: value };
            Office.context.ui.messageParent(JSON.stringify(message))
        })
    } else if(type === "save") {
        addSaveDialogEvent().then((value) => {
            const message: IOfficeMessageDialog = { type: "SAVE", chartId: chartInstance.getChartId(), newChartDataAsBase64: value };
            Office.context.ui.messageParent(JSON.stringify(message))
        })
    }
}

async function addInsertDialogEvent(){
    try{
        const base64HelperInstance = getBase64HelperInstance()
        const chartInstance = getChartInstance()

        const appState = getAppState()
        const base64 = appState.chartAsBase64

        if (!base64) return false;

        await Word.run(async (context) => {
            const getSelection = context.document.getSelection()
            const image = getSelection.insertInlinePictureFromBase64(
                base64,
                Word.InsertLocation.replace
            )

            await context.sync()

            // Add ContentControls
            const contentControl = image.insertContentControl()
            contentControl.tag = chartInstance.getChartId()
            contentControl.appearance = Word.ContentControlAppearance.hidden

            await context.sync()

            // Add CustomXmlPart
            const customXmlPart = context.document.customXmlParts
            const chartDataAsBase64 = base64HelperInstance.createChartDataAsBase64()
            customXmlPart.add(`<MyCustomCharts id="${chartInstance.getChartId()}">${chartDataAsBase64}</MyCustomCharts>`)

            await context.sync();
        })
    } catch(e) {
        console.error(e)
        return false
    }

    return true
}

async function addSaveDialogEvent(){
    try{
        const appState = getAppState()
        const base64 = appState.chartAsBase64

        if (!base64) return '';

        await Word.run(async (context) => {
            const getSelection = context.document.getSelection()
            const contentControls = getSelection.getContentControls()
            contentControls.load("items")

            await context.sync()            
            const contentControl = contentControls.items[0]

            const images = contentControl.inlinePictures

            images.load("items")
            await context.sync()

            const oldImg = images.items[0]

            oldImg.load(["width", "height", "altTextTitle", "altTextDescription"])
            await context.sync()

            const newImg = contentControl.insertInlinePictureFromBase64(
                base64,
                Word.InsertLocation.replace
            )

            await context.sync()

            newImg.set({
                lockAspectRatio: false, 
                width: oldImg.width, 
                height: oldImg.height, 
                altTextTitle: oldImg.altTextTitle, 
                altTextDescription: oldImg.altTextDescription
            })

            await context.sync()
        })
    } catch(e) {
        console.error(e)
        return ''
    } finally {
        // Add CustomXmlPart
        const base64HelperInstance = getBase64HelperInstance()
        return base64HelperInstance.createChartDataAsBase64()
    }
}
