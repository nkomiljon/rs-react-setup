import { createBrowserRouter } from 'react-router';
import { Layout } from '../components/Layout';
import { Characters } from '../pages/characters/Characters';
import { charactersLoader } from '../utils/charactersLoader';
import { NotFound } from '../pages/not-found/NotFound';
import { About } from '../pages/about/About';
import { Details } from '../pages/details/Details';
import { detailsLoader } from '../utils/detailsLoader';
import { ErrorBoundary } from '../components/Error/ErrorBoundary';
import { EmptyDetails } from '../pages/details/EmptyDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Characters />,
        loader: charactersLoader,
        errorElement: <ErrorBoundary />,
        children: [
          { index: true, element: <EmptyDetails /> },
          {
            path: ':id',
            element: <Details />,
            loader: detailsLoader,
            errorElement: <ErrorBoundary />,
          },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
