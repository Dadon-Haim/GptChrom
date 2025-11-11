import { HTMLAnyElement, IDomOption, TEvent } from "src/interface/dom.interfaces.js";

const settings = {
    dom:{prefix:"haim-"}
};
const ElementMap = {} as Record<string, Dom>;
let id_count = 0;

export default class Dom{
    public element : HTMLAnyElement;
    private options :IDomOption;

    constructor(options:IDomOption,elem?){
        this.options = options;
        this.initOption()
        if(elem){
            this.options.id = elem.id
            this.options.c = elem.className
            this.element = elem;
            this.element.dataset["show"] = "true"
            this.element.dataset["active"] = "true"
            ElementMap[this.options.id ] = this;
        }
        else{
            this.createElement()
        }
    }

    public show     =()                     => (this.setDataset("show","true"));
    public hide     =()                     => (this.setDataset("show","false"));
    public active     =()                     => (this.setDataset("active","true"));
    public inactive     =()                     => (this.setDataset("active","false"));
    public clear    =()                     => (this.element.innerText="", this);
    public html     =(txt:string)           => (this.element.innerHTML = txt  ,this);
    public text     =(txt:string)           => (this.element.innerText = txt  ,this);
    public addHtml  =(txt:string)           => (this.element.innerHTML += txt ,this);
    public addText  =(txt:string)           => (this.element.innerText += txt ,this);
    public getChild =(qry:string)           => (this.element.querySelector(qry));
    public getChilds=(qry:string)           => (this.element.querySelectorAll(qry));
    public addChild =(...elm:HTMLElement[]) => (elm.forEach(e=>this.element.appendChild(e)),this);
    public toggleShow = ()=>  (this.getDatasetBool("show")?this.hide():this.show());
    public getDataset = (key) => (this.element.dataset[key]);
    public getDatasetBool = (key) => (this.element.dataset[key]=="true");
    
    public onClick      = (handler:TEvent<PointerEvent>)  => this.onEvent("click",handler);
    public onMousedown  = (handler:TEvent<MouseEvent>)    => this.onEvent("mousedown",handler);
    public onRightclick = (handler:TEvent<MouseEvent>)    => this.onEvent("contextmenu",handler);
    public onMouseup    = (handler:TEvent<MouseEvent>)    => this.onEvent("mouseup",handler);
    public onMouseout   = (handler:TEvent<MouseEvent>)    => this.onEvent("mouseout",handler);
    public onKeydown    = (handler:TEvent<KeyboardEvent>) => this.onEvent("keydown",handler);
    public onKeyup      = (handler:TEvent<KeyboardEvent>) => this.onEvent("keyup",handler);
    public onKeypress   = (handler:TEvent<KeyboardEvent>) => this.onEvent("keypress",handler);
    public onInput      = (handler:TEvent<InputEvent>)    => this.onEvent("input",handler);

    public setDataset(key:string,value:string , condition = true){
        if(condition)
            this.element.dataset[key] = value
        return this;
    }
    private createElement(){
        this.element = document.createElement(this.options.tag ||"div") as HTMLDivElement
        this.element.id = this.options.id
        this.element.className = this.options.c

        for(let key in this.options.dataset)
            this.element.dataset[key] = this.options.dataset[key]
        for(let key in this.options.style)
            this.element.style[key] = this.options.style[key]
        for(let key in this.options.attributes)
            this.element.setAttribute(key,this.options.attributes[key])

        this.onClick     (this.options.click);
        this.onMousedown (this.options.mousedown);
        this.onRightclick(this.options.rightclick);
        this.onMouseup   (this.options.mouseup);
        this.onMouseout  (this.options.mouseout);
        this.onKeydown   (this.options.keydown);
        this.onKeyup     (this.options.keyup);
        this.onKeypress  (this.options.keypress);
        this.onInput     (this.options.input);
        
        ElementMap[this.options.id] = this;
        this.options.parent.appendChild(this.element)
        log("INFO",{mgs:"element created",target:this.element,ElementMap})
    }
    public onEvent(eventName:keyof HTMLElementEventMap,handler:TEvent){
        if(handler){
            log("INFO",{mgs:"event addings", eventName, target:this.element})
            this.element.addEventListener(eventName,handler)
        }
        return this;
    }
    private initOption(){
        this.options.c      = settings.dom.prefix+ (this.options.c || "");
        this.options.id     = settings.dom.prefix+ (this.options.id || `id-${id_count++}`);
        this.options.parent = this.options.parent || document.body;
        this.options.style  = {...(this.options.style||{}) };
        this.options.attributes  = {...(this.options.attributes||{}) };
        this.options.dataset  = {
            show: "true",
            active:"false",
            focus:"false",
            ...(this.options.dataset||{}) 
        };
    }

    public static Get = (id:string) => ElementMap[id] || new Dom({} , document.getElementById(id));
    public static GetElements = (qry:string) => document.querySelectorAll(qry);


}












const libName = "Dom"
const debug = false
function log(
    type: "NORMAL"|"ERROR"|"WARN"|"INFO"|"SUCCESS"|"FAILED",
    text:any
){
    if(debug )
        console.log(`${type} - ${libName} : `,text)
}