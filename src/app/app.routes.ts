import { Routes } from '@angular/router';
import { Home } from './contents/home/home';
import { Accounts } from './contents/accounts/accounts';
import { Stats } from './contents/stats/stats';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        pathMatch: 'full',
        title: 'OS Demo - Home'
    },
    {
        path: 'accounts',
        component: Accounts,
        title: 'OS Demo - Accountst',
        //canActivate: [authGuard],
    },
    {
        path: 'stats',
        component: Stats,
        title: 'OS Demo - Stats',
        //canActivate: [authGuard],
    },
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
