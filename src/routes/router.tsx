import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { HomePage } from '../features/dashboard/HomePage';
import { JobsPage } from '../features/projects/JobsPage';
import { JobDetailPage } from '../features/projects/JobDetailPage';
import { ClientsPage } from '../features/clients/ClientsPage';
import { ClientDetailPage } from '../features/clients/ClientDetailPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { EstimateEditorPage } from '../features/estimates/EstimateEditorPage';
import { NotFoundPage } from '../features/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'jobs', element: <JobsPage /> },
      { path: 'jobs/:projectId', element: <JobDetailPage /> },
      { path: 'clients', element: <ClientsPage /> },
      { path: 'clients/:clientId', element: <ClientDetailPage /> },
      { path: 'estimate/new', element: <EstimateEditorPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
