import { Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-surface-muted">
      <header className="border-b border-surface-border bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-brand-600" />
            <span className="text-lg font-semibold tracking-tight text-slate-900">CRM</span>
          </div>
          <nav className="text-sm text-slate-500">v0.1 · MVP</nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
