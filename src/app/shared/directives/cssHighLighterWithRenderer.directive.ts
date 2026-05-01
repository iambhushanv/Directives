import { Directive, ElementRef, HostBinding, HostListener, OnInit, Renderer2 } from "@angular/core";



@Directive({
    selector: '[advanceCss]'
})
export class CssHighLighterWithRenderer implements OnInit {
    @HostBinding('innerHTML') innerHTML: String = 'I Love Angular'
    @HostBinding('style.backgroundColor') bgColor : string = 'skyblue'
    constructor(
        private _eleRef: ElementRef,
        private _renderer: Renderer2
    ) {

    }
    ngOnInit(): void {
        this._renderer.setStyle(this._eleRef.nativeElement, 'background-color', 'lightgreen');
        this._renderer.setStyle(this._eleRef.nativeElement, 'color', '#fff')
        this._renderer.addClass(this._eleRef.nativeElement, 'alert')
        this._renderer.addClass(this._eleRef.nativeElement, 'alert-info')

    }

    @HostListener('mouseover')
    onMouseOver() {
        // this._renderer.setStyle(this._eleRef.nativeElement, 'background-color', 'blueviolet');
        this.bgColor = 'blueviolet'
    }

    @HostListener('mouseout')
    onMouseOut() {
        // this._renderer.setStyle(this._eleRef.nativeElement, 'background-color', 'transparent');
        // this._renderer.setStyle(this._eleRef.nativeElement, 'background-color', 'lightgreen');
        this.bgColor = 'lightgreen'

    }
}





