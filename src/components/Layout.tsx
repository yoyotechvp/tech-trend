import type { JSX } from 'preact';

interface LayoutProps {
  children: JSX.Element | JSX.Element[];
  onNavigate?: (page: string) => void;
}

const Layout = ({ children, onNavigate }: LayoutProps) => {
  const handleNavClick = (e: Event, page: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10 transition-all duration-300">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold text-primary transition-transform duration-300 hover:scale-105">
            科技趋势
          </h1>
          <nav className="flex gap-6">
            <a 
              href="/" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors duration-300 font-medium"
            >
              首页
            </a>
            <a 
              href="/admin" 
              onClick={(e) => handleNavClick(e, 'admin')}
              className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors duration-300 font-medium"
            >
              后台管理
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 shadow-inner mt-12 py-8 md:py-12">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm md:text-base">© 2026 科技趋势数字杂志. 保留所有权利.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;