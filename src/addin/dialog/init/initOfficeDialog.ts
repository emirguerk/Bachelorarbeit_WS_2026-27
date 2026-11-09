import { setAppState } from "../../shared/state/AppState"
import { IOfficeMessageDialog } from "../../shared/types/IOfficeMessageDialog";
import { initDialog } from "./initDialog";

export function initOfficeDialog(){
    Office.context.ui.addHandlerAsync(Office.EventType.DialogParentMessageReceived,
        async (args) => {
            const messageFromParent = JSON.parse(args.message) as any
            
            if (messageFromParent.type === 'INIT') {                                
                setAppState(messageFromParent.initAppState)
                initDialog()             
            }            
        }
    )

    const message: IOfficeMessageDialog = { type: 'DIALOG_READY' };
    Office.context.ui.messageParent(JSON.stringify(message));
}
