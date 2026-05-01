import { useState, useEffect, useCallback } from 'react';
import Hero from '../components/Hero';
import PostCard from '../components/PostCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { getPosts, getPostsByCategory } from '../data/posts';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    const posts = getPostsByCategory(activeCategory);
    setFilteredPosts(posts);
  }, [activeCategory]);

  const { displayedItems, hasMore, isLoading, loadMore, reset } = useInfiniteScroll(filteredPosts, 6);

  useEffect(() => {
    reset();
  }, [activeCategory, reset]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const sentinel = document.getElementById('scroll-sentinel');
    if (sentinel) {
      observer.observe(sentinel);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading, loadMore]);

  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  return (
    <div>
      <Hero />

      <section id="content" className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-medium-gray mb-4">
              Latest Stories
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-8">
              Curated for You
            </h2>
            <CategoryFilter
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {/* Loading State */}
          {isLoading && <LoadingSpinner />}

          {/* Sentinel for Infinite Scroll */}
          {hasMore && !isLoading && (
            <div id="scroll-sentinel" className="h-20" />
          )}

          {/* End of Content */}
          {!hasMore && displayedItems.length > 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-px bg-black/20 mx-auto mb-4" />
              <p className="text-sm uppercase tracking-widest text-medium-gray">
                You've reached the end
              </p>
            </div>
          )}

          {/* Empty State */}
          {displayedItems.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="font-serif text-2xl text-medium-gray mb-4">
                No stories yet
              </p>
              <p className="text-sm text-medium-gray">
                Be the first to write something amazing.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
