import Dom from "./dom";

export function CreatePopUp(){
    new Dom({id:"PopUp"}).hide()
}

export function PopUp(txt:string){
    let popup = Dom.Get("haim-PopUp").show().text(txt)
    setTimeout(()=>{
        popup.hide()
    },1000)
}