(() => {
  // src/tools/clipboard.ts
  async function copy(txt) {
    await navigator.clipboard.writeText(txt);
  }
  async function paste() {
    return await navigator.clipboard.readText();
  }

  // src/tools/dom.ts
  var settings = {
    dom: { prefix: "haim-" }
  };
  var ElementMap = {};
  var id_count = 0;
  var Dom = class _Dom {
    constructor(options, elem) {
      this.show = () => this.setDataset("show", "true");
      this.hide = () => this.setDataset("show", "false");
      this.active = () => this.setDataset("active", "true");
      this.inactive = () => this.setDataset("active", "false");
      this.clear = () => (this.element.innerText = "", this);
      this.html = (txt) => (this.element.innerHTML = txt, this);
      this.text = (txt) => (this.element.innerText = txt, this);
      this.addHtml = (txt) => (this.element.innerHTML += txt, this);
      this.addText = (txt) => (this.element.innerText += txt, this);
      this.getChild = (qry) => this.element.querySelector(qry);
      this.getChilds = (qry) => this.element.querySelectorAll(qry);
      this.addChild = (...elm) => (elm.forEach((e) => this.element.appendChild(e)), this);
      this.toggleShow = () => this.getDatasetBool("show") ? this.hide() : this.show();
      this.getDataset = (key) => this.element.dataset[key];
      this.getDatasetBool = (key) => this.element.dataset[key] == "true";
      this.onClick = (handler) => this.onEvent("click", handler);
      this.onMousedown = (handler) => this.onEvent("mousedown", handler);
      this.onRightclick = (handler) => this.onEvent("contextmenu", handler);
      this.onMouseup = (handler) => this.onEvent("mouseup", handler);
      this.onMouseout = (handler) => this.onEvent("mouseout", handler);
      this.onKeydown = (handler) => this.onEvent("keydown", handler);
      this.onKeyup = (handler) => this.onEvent("keyup", handler);
      this.onKeypress = (handler) => this.onEvent("keypress", handler);
      this.onInput = (handler) => this.onEvent("input", handler);
      this.options = options;
      this.initOption();
      if (elem) {
        this.options.id = elem.id;
        this.options.c = elem.className;
        this.element = elem;
        this.element.dataset["show"] = "true";
        this.element.dataset["active"] = "true";
        ElementMap[this.options.id] = this;
      } else {
        this.createElement();
      }
    }
    setDataset(key, value, condition = true) {
      if (condition)
        this.element.dataset[key] = value;
      return this;
    }
    createElement() {
      this.element = document.createElement(this.options.tag || "div");
      this.element.id = this.options.id;
      this.element.className = this.options.c;
      for (let key in this.options.dataset)
        this.element.dataset[key] = this.options.dataset[key];
      for (let key in this.options.style)
        this.element.style[key] = this.options.style[key];
      for (let key in this.options.attributes)
        this.element.setAttribute(key, this.options.attributes[key]);
      this.onClick(this.options.click);
      this.onMousedown(this.options.mousedown);
      this.onRightclick(this.options.rightclick);
      this.onMouseup(this.options.mouseup);
      this.onMouseout(this.options.mouseout);
      this.onKeydown(this.options.keydown);
      this.onKeyup(this.options.keyup);
      this.onKeypress(this.options.keypress);
      this.onInput(this.options.input);
      ElementMap[this.options.id] = this;
      this.options.parent.appendChild(this.element);
      log("INFO", { mgs: "element created", target: this.element, ElementMap });
    }
    onEvent(eventName, handler) {
      if (handler) {
        log("INFO", { mgs: "event addings", eventName, target: this.element });
        this.element.addEventListener(eventName, handler);
      }
      return this;
    }
    initOption() {
      this.options.c = settings.dom.prefix + (this.options.c || "");
      this.options.id = settings.dom.prefix + (this.options.id || `id-${id_count++}`);
      this.options.parent = this.options.parent || document.body;
      this.options.style = { ...this.options.style || {} };
      this.options.attributes = { ...this.options.attributes || {} };
      this.options.dataset = {
        show: "true",
        active: "false",
        focus: "false",
        ...this.options.dataset || {}
      };
    }
    static {
      this.Get = (id) => ElementMap[id] || new _Dom({}, document.getElementById(id));
    }
    static {
      this.GetElements = (qry) => document.querySelectorAll(qry);
    }
  };
  var libName = "Dom";
  var debug = false;
  function log(type, text) {
    if (debug)
      console.log(`${type} - ${libName} : `, text);
  }

  // src/tools/popup.ts
  function CreatePopUp() {
    new Dom({ id: "PopUp" }).hide();
  }
  function PopUp(txt) {
    let popup = Dom.Get("haim-PopUp").show().text(txt);
    setTimeout(() => {
      popup.hide();
    }, 1e3);
  }

  // src/GPT/GPT.ts
  function GPT() {
    console.log("Haim-GPT-start");
    CreatePopUp();
    const t1 = `<span class="haim-li_header">\u05E9\u05D0\u05DC\u05D4:</span>`;
    const t2 = `<span class="haim-li_header">\u05DB\u05D5\u05EA\u05E8\u05EA:</span>`;
    const GPT_nav = Dom.Get("stage-slideover-sidebar").show();
    const GPT_btn_settings = new Dom({ tag: "button", c: "btn_settings" }).html("settings").hide();
    const GPT_btn_index = new Dom({ tag: "button", c: "btn_index" }).html("index");
    const GPT_pannel_settings = new Dom({ c: "pannel_settings" }).hide();
    const GPT_pannel_index = new Dom({ c: "pannel_index" }).hide();
    GPT_btn_settings.onClick(() => {
      GPT_btn_settings.active();
      GPT_btn_index.inactive();
      GPT_pannel_index.hide();
      GPT_pannel_settings.show();
      displayPannelSetting();
    });
    GPT_btn_index.onClick(() => {
      GPT_btn_index.active();
      GPT_btn_settings.inactive();
      GPT_pannel_settings.hide();
      GPT_pannel_index.show();
      displayPannelIndex();
    });
    function displayPannelSetting() {
      console.log(111);
    }
    function displayPannelIndex() {
      GPT_pannel_index.clear();
      const ul = new Dom({ tag: "ul", parent: GPT_pannel_index.element });
      Dom.GetElements("article").forEach((article) => {
        if (article.dataset.turn == "assistant") {
          let p_html = article.querySelector("p").innerHTML.replaceAll("\u05E9\u05D0\u05DC\u05D4:", t1).replaceAll("\u05DB\u05D5\u05EA\u05E8\u05EA:", t2);
          if (!p_html.includes("\u05E9\u05D0\u05DC\u05D4:")) return;
          new Dom({ tag: "li", c: "li", parent: ul.element }).html(p_html).onClick(() => {
            article.scrollIntoView({ block: "start", behavior: "smooth" });
            setTimeout(() => {
              GPT_pannel_index.hide();
              GPT_btn_index.inactive();
            }, 500);
          });
        }
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.code == "Escape") {
        GPT_pannel_index.hide();
        GPT_pannel_settings.hide();
        GPT_btn_index.inactive();
        GPT_btn_settings.inactive();
      }
      if (e.ctrlKey && e.code == "KeyB") {
        GPT_nav.toggleShow();
      }
      if (e.ctrlKey && e.code == "KeyS") {
        e.preventDefault();
      }
    });
    window.addEventListener("mousedown", async (e) => {
      if (e.button == 1) {
        e.preventDefault();
        let element = e.target;
        let name = element.tagName;
        if (name == "CODE" || name == "TD" || element.className.includes(" p-4")) {
          element.style.backgroundColor = "#ff000040";
          setTimeout(() => {
            element.style.backgroundColor = "white";
          }, 500);
          copy(element.innerText);
          PopUp(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DC\u05D5\u05D7`);
        } else if (hasGPT_prompt(element)) {
          const p = await paste();
          log2("INFO", { copyP: p });
          document.getElementById("prompt-textarea").innerHTML += p;
        }
      }
    });
    function hasGPT_prompt(el) {
      while (el) {
        if (el.id === "prompt-textarea") return true;
        el = el.parentElement;
      }
      return false;
    }
  }
  var debug2 = false;
  function log2(type, text) {
    if (debug2)
      console.log(`${type}:  `, text);
  }

  // src/content.ts
  setTimeout(main, 500);
  function main() {
    const host = location.host;
    if (host == "chatgpt.com") {
      GPT();
    }
  }
})();
