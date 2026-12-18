import { Routes } from '@angular/router';
import { HomePage } from '../pages/home/home';
import { HomeMain } from '../pages/home/main/main';

export const routes: Routes = [
    {
        path: '',
        component: HomePage,
        children: [
            {
                path: '',
                component: HomeMain,
            },
        ],
    },
];
