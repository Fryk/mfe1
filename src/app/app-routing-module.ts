import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Sub1 } from './sub1/sub1';
import { environment } from '../environments/environment';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'sub1', component: Sub1 },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];

@NgModule({
  imports: [environment.production ? RouterModule.forChild(routes) : RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
