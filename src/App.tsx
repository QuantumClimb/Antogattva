/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar, AppRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { DonatePage } from './pages/DonatePage';
import { ShopPage } from './pages/ShopPage';

function parseRouteFromPath(pathname: string): AppRoute {
  if (pathname === '/donate' || pathname.startsWith('/donate/')) return '/donate';
  if (pathname === '/shop' || pathname.startsWith('/shop/')) return '/shop';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(window.location.pathname)
  );
  const [preselectedCause, setPreselectedCause] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (targetRoute: AppRoute, sectionId?: string, causeTitle?: string) => {
      if (causeTitle) {
        setPreselectedCause(causeTitle);
      } else if (targetRoute !== '/donate') {
        setPreselectedCause(undefined);
      }

      const nextUrl = sectionId ? `${targetRoute}#${sectionId}` : targetRoute;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      setRoute(targetRoute);

      if (sectionId) {
        // Defer scroll until HomePage has rendered if transitioning from another route
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#333333]">
        <Navbar currentRoute={route} onNavigate={handleNavigate} />

        <main className="flex-1">
          {route === '/' && <HomePage onNavigate={handleNavigate} />}
          {route === '/donate' && (
            <DonatePage
              initialCause={preselectedCause}
              onNavigate={handleNavigate}
            />
          )}
          {route === '/shop' && <ShopPage />}
        </main>

        <Footer onNavigate={handleNavigate} />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
