import { getCategories } from '../data/posts';

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  const categories = getCategories();

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-5 py-2 text-sm uppercase tracking-widest transition-all duration-300 ${
            activeCategory === category
              ? 'bg-pure-black text-pure-white'
              : 'bg-transparent text-medium-gray border border-black/10 hover:border-pure-black hover:text-pure-black'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
