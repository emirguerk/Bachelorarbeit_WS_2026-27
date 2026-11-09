import { updateCustomXml } from "../../shared/functions/officeDialogEvents";
import { IAppInitialState } from "../../shared/types/IAppState";
import { IOfficeMessageDialog } from "../../shared/types/IOfficeMessageDialog";
import { showPopUpDialog } from "./popUpDialog";

export function dispalyDialog(initAppState: IAppInitialState) {
    const host = initAppState.host
    
    if(!host)
        throw new Error(`Host not found: ${host}`)
    
    Office.context.ui.displayDialogAsync(`${host}/dialog.html`, 
        { height: 67, width: 80, displayInIframe: true },
            (asyncResult) => {
                const dialog = asyncResult.value

                if (asyncResult.status !== Office.AsyncResultStatus.Succeeded) {
                    console.log(asyncResult)
                    return
                }

                dialog.addEventHandler(Office.EventType.DialogMessageReceived,
                    async (args: any) => {
                        const messageFromChild = JSON.parse(args.message) as IOfficeMessageDialog

                        if(messageFromChild.type == 'DIALOG_READY') {                            
                            const message = { type: 'INIT', initAppState }
                            dialog.messageChild(JSON.stringify(message))
                            return
                        } else if(messageFromChild.type == 'INSERT') {
                            dialog.close()

                            messageFromChild.success 
                                ? showPopUpDialog('Chart inserted')
                                : showPopUpDialog('Something went wrong')            
                        } else if(messageFromChild.type == 'SAVE') {
                            dialog.close()

                            if(messageFromChild.newChartDataAsBase64 === ''){
                                showPopUpDialog('Something went wrong')
                                return
                            }

                            const result = await updateCustomXml(
                                messageFromChild.chartId, 
                                messageFromChild.newChartDataAsBase64
                            )

                            result
                                ? showPopUpDialog('Chart saved')
                                : showPopUpDialog('Something went wrong')
                            
                        }       
                    }
                )
            }
        )
}