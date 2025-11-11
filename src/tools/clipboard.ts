export async function copy(txt:string) {
    await navigator.clipboard.writeText(txt);
}
export async function paste() {
    return await navigator.clipboard.readText();
}