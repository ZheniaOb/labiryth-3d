

export function formatRecord(time: number | undefined): string {

    if(time === undefined) {
        return '-' 
    }

    return `rekord ${time.toFixed(1)} s `
    
}