import type { RouteObject } from 'react-router';
import { Layout } from './Layout';
import { NotFoundPage } from '../pages/NotFoundPage';
import { VacancyDetailsPage } from '../features/vacancies/pages/VacancyDetailsPage';
import { VacancyListPage } from '../features/vacancies/pages/VacancyListPage';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <VacancyListPage /> },
      { path: 'vacancies/:id', element: <VacancyDetailsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
