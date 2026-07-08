import { Routes } from '@angular/router';
import { MY_ROUTES } from '@routes';
import { CareerComponent } from "@modules/admin/work-flows/career-registration/components/career/career.component";
import { TeacherDistribution } from './work-flows/teacher-distribution/teacher-distribution';

export default [
    {
        path: MY_ROUTES.adminPages.user.base,
        title: 'Listado de Usuarios',
        loadComponent: () => CareerComponent
    },
    {
        path: 'teacher-distribution',
        title: 'distribucion del docente',
        loadComponent: () => TeacherDistribution
    },
    {
        path: 'teacher-distribution-saved',
        loadComponent: () => import('./work-flows/teacher-distribution-saved/teacher-distribution-saved')
            .then(m => m.TeacherDistributionSaved)
    }
] as Routes;
