import { ReactNode } from "react";

interface GridLayoutProps {
  sidebar: ReactNode;
  children: ReactNode; // el contenido principal
}

export function GridLayout({ sidebar, children }: GridLayoutProps) {
  return (
    <div className="grid grid-cols-4 gap-4 min-h-screen p-4">
      {/* Sidebar (1 columna) */}
      <aside className="col-span-1 bg-gray-100 p-4 rounded-2xl shadow-md">
        {sidebar}
      </aside>

      {/* Contenido principal (3 columnas) */}
      <main className="col-span-3 bg-white p-6 rounded-2xl shadow-md">
        {children}
      </main>
    </div>
  );
}