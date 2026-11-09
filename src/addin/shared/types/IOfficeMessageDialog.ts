import { IAppInitialState } from "./IAppState";

interface IDialogReady {
    type: 'DIALOG_READY'
}

interface IInit {
    type: 'INIT'
    initAppState: IAppInitialState
}

interface IDialogInsert {
    type: 'INSERT'
    success: boolean
}

interface IDialogSave {
    type: 'SAVE'
    chartId: string
    newChartDataAsBase64: string
}

export type IOfficeMessageDialog = IInit | IDialogReady | IDialogInsert | IDialogSave