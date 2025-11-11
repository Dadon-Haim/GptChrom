
export interface HTMLAnyElement extends HTMLDivElement{

}

export interface IDomOption{
    tag ?: string
    c   ?: string
    id  ?: string
    style  ?: TStyleCss,
    dataset ?: object,
    attributes?: IDomAtribute,
    parent?:HTMLElement,
    click ?: TEvent<PointerEvent>,
    mousedown ?: TEvent<MouseEvent>,
    rightclick ?:TEvent<MouseEvent>,
    mouseup ?: TEvent<MouseEvent>,
    mouseout ?: TEvent<MouseEvent>,
    keydown ?: TEvent<KeyboardEvent>,
    keyup ?: TEvent<KeyboardEvent>,
    keypress ?: TEvent<KeyboardEvent>,
    input ?: TEvent<InputEvent>,
}

export type TStyleCss = Partial<CSSStyleDeclaration>

export type TEvent<T=any> = (e?:T)=>void

export interface IDomAtribute{

}
