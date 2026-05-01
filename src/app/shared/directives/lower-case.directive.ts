import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective {

  constructor(
    private _eleRef : ElementRef,
    private _renderer2 : Renderer2

  ) { }

  @HostListener('keyup')
  onSearch() {
    let val = (this._eleRef.nativeElement.value as string).toLowerCase()
    console.log(val)
    // this._eleRef.nativeElement.value = val
    this._renderer2.setProperty(this._eleRef.nativeElement, 'value', val)
  }

  // @HostListener('keyup', ['$event'])
  // onSearch(eve: Event){
  //   let inputControl = (eve.target as HTMLInputElement)
  //   let val = inputControl.value.toLowerCase()
  //   inputControl.value = val

  // }

}
