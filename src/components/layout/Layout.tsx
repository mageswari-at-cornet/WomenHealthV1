import { Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="min-h-screen bg-theme">
      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}