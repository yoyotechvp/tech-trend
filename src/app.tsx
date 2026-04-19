import { useState, useEffect } from 'preact/hooks';
import Layout from './components/Layout';
import ArticleCard from './components/ArticleCard';
import Filter from './components/Filter';
import Login from './admin/Login';
import AdminDashboard from './admin/AdminDashboard';

interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  image: string;
}

export function App() {
  // 路由状态
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 检查认证状态
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  // 获取文章列表
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/articles');
      const data = await response.json();
      setArticles(data.map((article: any) => ({
        id: article._id,
        title: article.title,
        summary: article.summary,
        category: article.category,
        date: new Date(article.date).toISOString().split('T')[0],
        image: article.image
      })));
    } catch (error) {
      console.error('获取文章失败:', error);
      // 使用示例数据作为 fallback
      setArticles([
        {
          id: '1',
          title: '人工智能的未来发展趋势',
          summary: '探讨AI技术在各个领域的应用前景，以及未来可能的发展方向和挑战。',
          category: 'AI',
          date: '2026-04-15',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artificial%20intelligence%20technology%20future%20concept&image_size=landscape_16_9'
        },
        {
          id: '2',
          title: '元宇宙技术的最新进展',
          summary: '解析元宇宙技术的核心组件和最新突破，以及其对社会和产业的影响。',
          category: '元宇宙',
          date: '2026-04-10',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=metaverse%20virtual%20reality%20technology&image_size=landscape_16_9'
        },
        {
          id: '3',
          title: '量子计算的商业化之路',
          summary: '分析量子计算技术的发展现状，以及其在商业应用中的潜力和挑战。',
          category: '量子计算',
          date: '2026-04-05',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quantum%20computing%20technology%20circuit&image_size=landscape_16_9'
        },
        {
          id: '4',
          title: '可持续科技的创新与应用',
          summary: '介绍环保科技的最新创新，以及如何通过技术手段实现可持续发展目标。',
          category: '可持续发展',
          date: '2026-03-28',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sustainable%20technology%20renewable%20energy&image_size=landscape_16_9'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // 登录处理
  const handleLogin = (_token: string) => {
    setIsAuthenticated(true);
    setCurrentPage('admin');
  };

  // 退出登录处理
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  // 导航处理
  const navigateTo = (page: string) => {
    if (page === 'admin' && !isAuthenticated) {
      setCurrentPage('login');
    } else {
      setCurrentPage(page);
    }
  };

  // 提取所有唯一分类
  const categories = Array.from(new Set(articles.map(article => article.category)));

  // 根据选中的分类过滤文章
  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  // 渲染不同页面
  if (currentPage === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (currentPage === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  // 首页
  return (
    <Layout onNavigate={navigateTo}>
      {/* 英雄区域 */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          探索科技前沿，把握未来趋势
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
          关注最新科技动态，了解行业发展趋势，洞察未来技术方向
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-1">
            浏览全部文章
          </button>
          <button className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
            了解更多
          </button>
        </div>
      </section>

      {/* 过滤器 */}
      <Filter 
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 文章卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">加载中...</p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400">暂无文章</p>
          </div>
        ) : (
          filteredArticles.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              title={article.title}
              summary={article.summary}
              category={article.category}
              date={article.date}
              image={article.image}
            />
          ))
        )}
      </div>
    </Layout>
  );
}
