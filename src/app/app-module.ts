import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './home-component/home-component';
import { ProdutoComponent } from './produto-component/produto-component';
import { SobreComponent } from './sobre-component/sobre-component';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MenuSuperior } from './menu-superior/menu-superior';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    ProdutoComponent,
    SobreComponent,
    ProdutoDetalhe,
    MenuSuperior
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
