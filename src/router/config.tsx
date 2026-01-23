import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const AboutPage = lazy(() => import('../pages/about/page'));
const AutomatismePage = lazy(() => import('../pages/automatisme/page'));
const ElectricitePage = lazy(() => import('../pages/electricite/page'));
const InstrumentationPage = lazy(() => import('../pages/instrumentation/page'));
const HydrauliquePneumatiquePage = lazy(() => import('../pages/hydraulique-pneumatique/page'));
const RealisationsPage = lazy(() => import('../pages/realisations/page'));
const CataloguePage = lazy(() => import('../pages/catalogue/page'));
const ContactPage = lazy(() => import('../pages/contact/page'));
const VentePiecesPage = lazy(() => import('../pages/vente-pieces/page'));
const ProductDetailPage = lazy(() => import('../pages/product-detail/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));
import ProduitsPage from '../pages/produits/page';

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
    path: '/electricite',
    element: <ElectricitePage />,
  },
  {
    path: '/instrumentation',
    element: <InstrumentationPage />,
  },
  {
    path: '/hydraulique-pneumatique',
    element: <HydrauliquePneumatiquePage />,
  },
  {
    path: '/realisations',
    element: <RealisationsPage />,
  },
  {
    path: '/catalogue',
    element: <CataloguePage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/vente-pieces',
    element: <VentePiecesPage />,
  },
  {
    path: '/product-detail',
    element: <ProductDetailPage />,
  },
  {
    path: '/produits',
    element: <ProduitsPage />
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
