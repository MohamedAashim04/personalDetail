import { Routes } from '@angular/router';
import { PersonGrid } from './person-view-form/person-view-form';
import { PersonForm } from './person-form/person-form';
import { Login } from './login/login';

export const routes: Routes = [
    { path: 'person', component: PersonGrid },
    { path: 'person-form', component: PersonForm },
    { path: 'person-form/:id', component: PersonForm },
    {path:'', component:Login}
];
