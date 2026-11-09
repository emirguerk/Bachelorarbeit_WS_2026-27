import '../components/loadingComponent'
import '../../shared/styles/components/loading.css'
import { UseCase } from '../../shared/enums/useCaseEnum'

export function initLoading(useCase?: UseCase){
    const root = document.querySelector('#root') as HTMLElement

    switch(useCase){
        case UseCase.UPDATE_CHART_TABLE:
        case UseCase.UPDATE_CHART_FORMAT:
            return root.innerHTML = `
                <loading-view type="save"></loading-view>
            `
        case UseCase.CREATE_NEW_CHART:
            return root.innerHTML = `
                <loading-view type="insert"></loading-view>
            `
        default:
            return root.innerHTML = `
                <loading-view></loading-view>
            `
    }
}
