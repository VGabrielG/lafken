import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { About } from './about/about';
import { Camping } from './experiencias/valdivia/camping/camping';
import { RvPark } from './experiencias/valdivia/rv-park/rv-park';
import { Tinajas } from './experiencias/valdivia/tinajas/tinajas';
import { Glamping } from './experiencias/cajon-del-maipo/glamping/glamping';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'experiencias/valdivia/camping',
    component: Camping
  },
  {
    path: 'experiencias/valdivia/rv-park',
    component: RvPark
  },
  {
    path: 'experiencias/valdivia/tinajas',
    component: Tinajas
  },
  {
    path: 'experiencias/cajon-del-maipo/glamping',
    component: Glamping
  },
  {
    path: 'contact',
    component: ContactComponent
  }
];
