import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ProdutoComponent } from './produto-component/produto-component';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';
import { SobreComponent } from './sobre-component/sobre-component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path: 'home', component: HomeComponent},
  {path: 'produto', component: ProdutoComponent},
  {path: 'produto-detalhe', component: ProdutoDetalhe},
  {path: 'sobre', component: SobreComponent},
  { path: 'produto-detalhe/:id', component: ProdutoDetalhe},
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
