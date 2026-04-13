import { Routes } from "@angular/router";

export const autoRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('../../components/auto/auto-list/auto-list')
    },
    {
        path: 'create-auto',
        loadComponent: () => import('../../components/auto/auto-create/auto-create')
    },
    {
        path: ':id',
        loadComponent: () => import('../../components/auto/auto-by-id/auto-by-id')
    }
];

export default autoRoutes;