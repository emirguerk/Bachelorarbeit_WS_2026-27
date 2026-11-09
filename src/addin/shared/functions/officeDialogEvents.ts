export async function getChartIdFromImageSelection(){
    try{
        return await Word.run(async (context) => {
            const range = context.document.getSelection()

            const contentControls = range.getContentControls()
            contentControls.load('items/tag')

            await context.sync()
            
            return contentControls.items[0].tag
        })
    } catch(error){
        console.error(error)
        return ''
    }
}

export async function getCustomXml(id: string): Promise<string | null> {
    try{
        return await Word.run(async (context) => {
            // 1. Alle Custom XML Parts aus dem Dokument laden
            const xmlParts = context.document.customXmlParts
            xmlParts.load("items")
            await context.sync()

            // 2. Durch die Parts iterieren und das XML auslesen
            for (const part of xmlParts.items) {
                const xmlBlob = part.getXml()
                await context.sync()

                // Prüfen, ob dieses XML-Teil unsere gesuchte ID enthält
                if (xmlBlob.value.includes(`id="${id}"`)) {
                    // Den Inhalt zwischen <MyCustomCharts ...> und </MyCustomCharts> lesen
                    const match = xmlBlob.value.match(/<MyCustomCharts[^>]*>(.*?)<\/MyCustomCharts>/s)
                    return match ? match[1] : null
                }
            }

            return null
        })
    } catch(error){
       throw new Error(`${error}`)
    }
}

export async function updateCustomXml(id: string, newChartDataAsBase64: string): Promise<boolean> {
    try {
        return await Word.run(async (context) => {
            const xmlParts = context.document.customXmlParts
            xmlParts.load("items")
            await context.sync()

            // 1. Nach dem alten CustomXmlPart suchen
            for (const part of xmlParts.items) {
                const xmlBlob = part.getXml()
                await context.sync()

                if (xmlBlob.value.includes(`id="${id}"`)) {
                    // Alt-Teil löschen
                    part.setXml(`<MyCustomCharts id="${id}">${newChartDataAsBase64}</MyCustomCharts>`)
                    await context.sync()
                    break
                }
            }

            return true
        })
    } catch (error) {
        console.error("Fehler beim Aktualisieren von Custom XML:", error)
        throw new Error(`${error}`)
    }
}