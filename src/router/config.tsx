
import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const HomePage = lazy(() => import('../pages/home/page'));
const AboutPage = lazy(() => import('../pages/about/page'));
const AutomatismePage = lazy(() => import('../pages/automatisme/page'));
const HydrauliquePage = lazy(() => import('../pages/hydraulique/page'));
const PneumatiquePage = lazy(() => import('../pages/pneumatique/page'));
const ElectricitePage = lazy(() => import('../pages/electricite/page'));
const InstrumentationPage = lazy(() => import('../pages/instrumentation/page'));
const CataloguePage = lazy(() => import('../pages/catalogue/page'));
const ProduitsPage = lazy(() => import('../pages/produits/page'));
const RealisationsPage = lazy(() => import('../pages/realisations/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));
import ContactPage from '../pages/contact/page';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/automatisme',
    element: <AutomatismePage />,
  },
  {
    path: '/hydraulique',
    element: <HydrauliquePage />,
  },
  {
    path: '/pneumatique',
    element: <PneumatiquePage />,
  },
  {
    path: '/electricite',
    element: <ElectricitePage />,
  },
  {
    path: '/instrumentation',
    element: <InstrumentationPage />,
  },
  {
    path: '/catalogue',
    element: <CataloguePage />,
  },
  {
    path: '/produits',
    element: <ProduitsPage />,
  },
  {
    path: '/realisations',
    element: <RealisationsPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
