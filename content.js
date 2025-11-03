let Answers = [];
let InsertPress= false

setTimeout(()=>{
    const container =  createElement("div","haimContainer",document.body) 
    const btn       =  createElement("button","",container) 
    const ul        =  createElement("ul","",container) 

    btn.onclick=()=>{
        Answers=[]
        ul.innerHTML="";
        let articles = document.getElementsByTagName(`article`)
        for(let i=0; i<articles.length;i++){
            if(articles[i].dataset.turn=="assistant")
            Answers.push({header:articles[i].getElementsByTagName("p")[0].innerHTML , elem:articles[i]})
        }
        Answers.forEach(v=>{
            let li = createElement("li","",ul,v.header) 
            li.addEventListener("click",()=>{v.elem.scrollIntoView({block: "start",behavior: "smooth"});})
        })
    }

    window.addEventListener("keyup",(e)=>{
        if(e.key == "Insert"){
            e.preventDefault();
            container.style.display = InsertPress? "flex":"none"
            InsertPress =!InsertPress;
        }    
    })
},3000)

window.addEventListener("dblclick",(e)=>{
    let element = e.target;
    let name = element.tagName
    if(name == "CODE" || name=="TD")
        copy(element.innerText)
})







// -------------
function createElement(tag,classname,dad,text){
    const element = document.createElement(tag)
    element.className = classname
    if(text)
        element.innerHTML = text
    dad.appendChild(element)
    return element;
}


function copy(text){
    navigator.clipboard.writeText(text)
}
