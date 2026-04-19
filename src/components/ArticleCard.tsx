interface ArticleCardProps {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  image: string;
}

const ArticleCard = ({
  title,
  summary,
  category,
  date,
  image,
}: ArticleCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl group">
      <div className="relative h-56 md:h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 left-4">
          <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-md">
            {category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
            {date}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 transition-colors duration-300 group-hover:text-primary dark:group-hover:text-primary">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
          {summary}
        </p>
        <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-1 flex items-center justify-center gap-2">
          阅读更多
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;