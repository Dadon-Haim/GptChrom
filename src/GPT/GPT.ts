import { copy, paste } from "src/tools/clipboard";
import Dom from "src/tools/dom"
import { CreatePopUp, PopUp } from "src/tools/popup";

export default function GPT(){
    console.log("Haim-GPT-start")
    CreatePopUp()
    const t1 = `<span class="haim-li_header">שאלה:</span>`;
    const t2 = `<span class="haim-li_header">כותרת:</span>`;
    const GPT_nav             = Dom.Get("stage-slideover-sidebar").show();
    const GPT_btn_settings    = new Dom({tag:"button",c:"btn_settings"}).html("settings").hide();
    const GPT_btn_index       = new Dom({tag:"button",c:"btn_index"}).html("index");
    const GPT_pannel_settings = new Dom({c:"pannel_settings"}).hide();
    const GPT_pannel_index    = new Dom({c:"pannel_index"}).hide();

    GPT_btn_settings.onClick(()=>{
        GPT_btn_settings.active();
        GPT_btn_index.inactive();
        GPT_pannel_index.hide()
        GPT_pannel_settings.show()
        displayPannelSetting()
    })

    GPT_btn_index.onClick(()=>{
        GPT_btn_index.active();
        GPT_btn_settings.inactive();
        GPT_pannel_settings.hide()
        GPT_pannel_index.show()
        displayPannelIndex()
    })
   


    function displayPannelSetting(){
        console.log(111)
    }

    function displayPannelIndex(){
        GPT_pannel_index.clear();
        const ul = new Dom({tag:"ul",parent:GPT_pannel_index.element});
        Dom.GetElements("article").forEach((article:HTMLElement)=>{
            if(article.dataset.turn=="assistant"){
                let p_html = article.querySelector("p").innerHTML.replaceAll("שאלה:",t1).replaceAll("כותרת:",t2);
                if(!p_html.includes("שאלה:")) return;
                new Dom({tag:"li",c:"li",parent:ul.element})
                    .html(p_html)
                    .onClick(()=>{
                        article.scrollIntoView({block: "start",behavior: "smooth"});
                        setTimeout(()=>{
                            GPT_pannel_index.hide();
                            GPT_btn_index.inactive();
                        },500)
                    })
                ;
            }
        })
    }


    window.addEventListener("keydown",(e)=>{
        if(e.code =="Escape"){
            GPT_pannel_index.hide();
            GPT_pannel_settings.hide();
            GPT_btn_index.inactive();
            GPT_btn_settings.inactive();
        }
        if(e.ctrlKey && e.code =="KeyB"){
            GPT_nav.toggleShow();
        }
        if(e.ctrlKey && e.code =="KeyS"){
            e.preventDefault();
        }
    })
    
    window.addEventListener("mousedown",async(e)=>{
        if(e.button==1){
            e.preventDefault();
            let element = e.target as any;
            let name = element.tagName;
            if(name == "CODE" || name=="TD" || element.className.includes(" p-4")){
                element.style.backgroundColor ="#ff000040"
                setTimeout(()=>{element.style.backgroundColor ="white"},500)
                copy(element.innerText)
                PopUp(`הועתק ללוח`)
            }
            else if(hasGPT_prompt(element)){
                const p = await paste();
                log("INFO",{copyP:p})
                document.getElementById("prompt-textarea").innerHTML +=p;

            }
        }
    })
    function hasGPT_prompt(el) {
    while (el) {
        if (el.id === "prompt-textarea") return true;
        el = el.parentElement;
    }
    return false;
    }

}




const debug = false
function log(
    type: "NORMAL"|"ERROR"|"WARN"|"INFO"|"SUCCESS"|"FAILED",
    text:any
){
    if(debug )
        console.log(`${type}:  `,text)
}