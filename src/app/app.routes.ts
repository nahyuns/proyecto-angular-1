import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { About } from './page/about/about';

export const routes: Routes = [
    /*DEFINIMOS RUTA RAIZ*/
    {path: "", component : Home},
    {path: "home", component: Home}, 
    {path: "contact", component: Contact},
    {path: "about", component: About},
    {path: "products", component: Products}
];
