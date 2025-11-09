let Answers = [];
let InsertPress= false
const prefix = "haim-";
const clicks = [prefix+"btn_settings",prefix+"btn_indexList"];

const store = { 
    
}


setTimeout(()=>{
    console.log("Haim-start")
    const Nav = document.getElementById("stage-slideover-sidebar");
    show(Nav);
    const Btn_Settings      = createButton({c:"btn_settings" , t:"settings"})
    const Btn_IndexList     = createButton({c:"btn_indexList", t:"index"})
    const Pannel_Settings   = createPannel({c:"pannel_settings"})
    const Pannel_IndexList  = createPannel({c:"pannel_indexList"})



    document.addEventListener("click",({target})=>{
        if(!clicks.includes(target.className)) return

        if(target.className == prefix+"btn_indexList"){
            showOrHide(Pannel_IndexList , toggleActive(target));
            hide(Pannel_Settings);
            unactive(Btn_Settings);
            Pannel_IndexList_Handler()
        }

        if(target.className == prefix+"btn_settings"){
            showOrHide(Pannel_Settings , toggleActive(target));
            hide(Pannel_IndexList);
            unactive(Btn_IndexList);
            Pannel_Settings_Handler();
        }
    })

    function Pannel_Settings_Handler(){}
    function Pannel_IndexList_Handler(){
        clear(Pannel_IndexList);
        const ul = createUl({dad:Pannel_IndexList});

        getElement(`article`).forEach(article=>{
            if(article.dataset.turn=="assistant"){
                let html = article.querySelector("p").innerHTML
                if(html.includes("שאלה:")){
                    html = html.replaceAll("שאלה:",`<span class="haim-li_header">שאלה:</span>`)
                    html = html.replaceAll("כותרת:",`<span class="haim-li_header">כותרת:</span>`)
                    createLi({c:"li",t:html, dad:ul , click:()=>{ console.log(3333);
                        article.scrollIntoView({block: "start",behavior: "smooth"});
                        hide(Pannel_IndexList);
                        unactive(Btn_IndexList);
                    }});
                }
            }
        })
    }

    window.addEventListener("keydown",(e)=>{
        if(e.code =="Escape"){
            hide(Pannel_IndexList);
            unactive(Btn_IndexList);
            hide(Pannel_Settings);
            unactive(Btn_Settings);
        }
        if(e.ctrlKey && e.code =="KeyB"){
            toggleShow(Nav);
        }
    })
},3000)





// -------------
function createElement(tag,obj={}){
    const element = document.createElement(tag);

    element.className = prefix+(obj.c || "none")
    element.innerHTML = obj.t || "";

    for(let key in (obj.dataset||{})) 
        element.dataset[key] = obj.dataset[key];
    if(obj.click)
        element.addEventListener("click",(e)=>obj.click(e))
    if(obj.dad)
        obj.dad.appendChild(element);
    else
        document.body.appendChild(element);
    return element;
}
function createButton(obj){return createElement("button",{...obj , dataset:{active:"false"}})}
function createPannel(obj){return createElement("div",{...obj , dataset:{show:"false"}})}
function createUl(obj){return createElement("ul",{...obj})}
function createLi(obj){return createElement("li",{...obj})}
function copy(text){navigator.clipboard.writeText(text)}



function NOT(boolStr){return boolStr=="true"? false:true}
function Bool(boolStr){return boolStr=="true"? true:false}
function toggleShow(elem){elem.dataset.show = NOT(elem.dataset.show) ; return Bool(elem.dataset.show)}
function toggleActive(elem){elem.dataset.active = NOT(elem.dataset.active); return Bool(elem.dataset.active)}
function hide(elem){elem.dataset.show = "false"}
function show(elem){elem.dataset.show = "true"}
function showOrHide(elem,bool){if(bool)show(elem); else hide(elem);}
function active(elem){elem.dataset.active = "true"}
function unactive(elem){elem.dataset.active = "false"}
function clear(elem){elem.innerHTML = ""}
function getElement(query){return document.querySelectorAll(query)}



window.addEventListener("dblclick",(e)=>{
    let element = e.target;
    let name = element.tagName
    if(name == "CODE" || name=="TD")
        copy(element.innerText)
})





