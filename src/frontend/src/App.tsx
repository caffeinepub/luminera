import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { PersonalizationProvider } from './personalization/PersonalizationProvider';
import { AppLayout } from './components/layout/AppLayout';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { VirtualTryOnPage } from './pages/VirtualTryOnPage';

const rootRoute = createRootRoute({
  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CatalogPage,
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$productId',
  component: ProductDetailPage,
});

const recommendationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recommendations',
  component: RecommendationsPage,
});

const tryOnRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/try-on',
  component: VirtualTryOnPage,
});

const routeTree = rootRoute.addChildren([
  catalogRoute,
  productRoute,
  recommendationsRoute,
  tryOnRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <PersonalizationProvider>
      <RouterProvider router={router} />
    </PersonalizationProvider>
  );
}
