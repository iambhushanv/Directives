import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { csHighLighterDirective } from './shared/directives/cssHighLighter.directive';
import { CssHighLighterWithRenderer } from './shared/directives/cssHighLighterWithRenderer.directive';
import { LowerCaseDirective } from './shared/directives/lower-case.directive';
import { CreditCardDirective } from './shared/directives/credit-card.directive';

@NgModule({
  declarations: [
    AppComponent,
    csHighLighterDirective,
    CssHighLighterWithRenderer,
    LowerCaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
