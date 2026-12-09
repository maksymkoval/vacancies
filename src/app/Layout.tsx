import { Outlet, ScrollRestoration } from 'react-router';
import { Toaster } from '../shared/ui/Toaster';

export const Layout = () => (
  <>
    <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 md:p-10">
      <Outlet />
    </main>
    <Toaster />
    <ScrollRestoration />
  </>
);
