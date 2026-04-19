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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent transition-transform duration-300 hover:scale-105">
            科技趋势
          </h1>
          <nav className="flex gap-8">
            <a 
              href="/" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-all duration-300 font-medium relative group"
            >
              首页
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="/admin" 
              onClick={(e) => handleNavClick(e, 'admin')}
              className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-all duration-300 font-medium relative group"
            >
              后台管理
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 md:py-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-inner mt-16 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                科技趋势
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                探索前沿科技动态，把握未来发展方向
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © 2026 科技趋势数字杂志. 保留所有权利.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;