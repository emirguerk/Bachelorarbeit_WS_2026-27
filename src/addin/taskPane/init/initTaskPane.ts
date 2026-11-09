export function initTaskPane(){
    const root = document.querySelector('#root') as HTMLElement
    
    root.innerHTML = `
            <main>

                <ul>
                    <li>
                        <button id="new-chart-dialog-button" class="button primary-button" type="button">Create new chart</button>
                    </li>

                    <li>
                        <button id="update-chart-table-dialog-button" class="button primary-button" type="button">Update chart table</button>
                    </li>

                    <li>
                        <button id="update-chart-format-dialog-button" class="button primary-button" type="button">Update chart format</button>
                    </li>
                </ul>

                <div class="pop-up">Something went wrong</div>
            </main>
            <footer></footer>
        `
}