import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { Schedule } from './pages/schedule/schedule';
import { History } from './pages/history/history';
import { ContactUs } from './pages/contact-us/contact-us';

export const routes: Routes = [{
    path: '',
    pathMatch: 'full',
    loadComponent: () => Homepage 
},
{
    path: 'schedule',
    pathMatch: 'full',
    loadComponent: () => Schedule
},
{
    path: 'history',
    pathMatch: 'full',
    loadComponent: () => History
},
{
    path: 'contact-us',
    pathMatch: 'full',
    loadComponent: () => ContactUs
}
];
