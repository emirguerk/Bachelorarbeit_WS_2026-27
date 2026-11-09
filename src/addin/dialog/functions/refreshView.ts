import { getChartInstance } from "../../shared/state/AppState";
import { initDialog } from "../init/initDialog";

export function refreshView(){    
    getChartInstance().destroyChart() 
    initDialog() 
}