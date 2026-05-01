import { Link } from 'react-router-dom';
import { Clock, ArrowUpRight } from 'lucide-react';

const PostCard = ({ post, index }) => {
  const isLarge = index === 0 || index === 3;

  return (
    <article
      className={`group cursor-pointer animate-fade-in ${
        isLarge ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Link to={`/post/${post.id}`} className="block h-full">
        <div className="relative h-full bg-pure-white border border-black/5 overflow-hidden">
          {/* Image Container */}
          <div className={`relative overflow-hidden ${isLarge ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover image-hover"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 bg-pure-white/90 backdrop-blur-sm text-xs uppercase tracking-widest font-medium">
                {post.category}
              </span>
            </div>

            {/* Arrow Icon */}
            <div className="absolute top-4 right-4 w-10 h-10 bg-pure-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <ArrowUpRight size={18} />
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-3 text-xs text-medium-gray mb-3">
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-medium-gray" />
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {post.readTime}
              </span>
            </div>

            <h3 className={`font-serif font-semibold leading-tight mb-3 group-hover:text-medium-gray transition-colors ${
              isLarge ? 'text-2xl md:text-3xl' : 'text-xl'
            }`}>
              {post.title}
            </h3>

            <p className="text-sm text-medium-gray leading-relaxed line-clamp-2">
              {post.excerpt}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default PostCard;
