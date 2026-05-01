import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, Calendar, Share2, Bookmark } from 'lucide-react';
import { getPosts } from '../data/posts';

const Post = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    const posts = getPosts();
    const currentPost = posts.find(p => p.id === id);
    
    if (currentPost) {
      setPost(currentPost);
      // Get related posts from same category
      const related = posts
        .filter(p => p.category === currentPost.category && p.id !== id)
        .slice(0, 3);
      setRelatedPosts(related);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">
          <div className="w-12 h-12 border-2 border-black/10 border-t-pure-black rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-pure-white">
      {/* Hero Image */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-24 left-6 lg:left-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-medium rounded-full hover:bg-white transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-xs uppercase tracking-widest font-medium mb-4">
              {post.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-12">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 pb-8 mb-8 border-b border-black/10">
          <div className="flex items-center gap-2 text-sm text-medium-gray">
            <Calendar size={16} />
            {post.date}
          </div>
          <div className="flex items-center gap-2 text-sm text-medium-gray">
            <Clock size={16} />
            {post.readTime}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <Share2 size={18} />
            </button>
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <Bookmark size={18} />
            </button>
          </div>
        </div>

        {/* Author */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-pure-black rounded-full flex items-center justify-center">
            <span className="text-white font-serif font-bold">H</span>
          </div>
          <div>
            <p className="font-medium">{post.author}</p>
            <p className="text-sm text-medium-gray">Writer & Photographer</p>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {post.content.split('\n\n').map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-relaxed text-dark-gray mb-6"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-black/10">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-soft-gray text-sm">{post.category}</span>
            <span className="px-3 py-1 bg-soft-gray text-sm">Black & White</span>
            <span className="px-3 py-1 bg-soft-gray text-sm">Style</span>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-off-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold mb-8">
              More in {post.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/post/${relatedPost.id}`}
                  className="group block bg-pure-white border border-black/5 overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover image-hover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold group-hover:text-medium-gray transition-colors">
                      {relatedPost.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default Post;
