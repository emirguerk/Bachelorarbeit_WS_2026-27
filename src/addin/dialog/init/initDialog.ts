export function initDialog(){
    const root = document.querySelector('#root') as HTMLElement
    root.innerHTML = `
        <header>
            <status-bar></status-bar>
        </header>
        <main>
            <header-command-bar></header-command-bar>
            <content-view></content-view>
            <message-dialog></message-dialog>
        </main>
        <footer>
            <footer-command-bar></footer-command-bar>
        </footer>
    `
    
}