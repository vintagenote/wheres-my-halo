import { useState, useEffect, useCallback } from 'react';

export const useInfiniteScroll = (items, itemsPerPage = 6) => {
  const [displayedItems, setDisplayedItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const endIndex = page * itemsPerPage;
    const newItems = items.slice(0, endIndex);
    setDisplayedItems(newItems);
    setHasMore(endIndex < items.length);
  }, [items, page, itemsPerPage]);

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    
    setIsLoading(true);
    
    // Simulate network delay for smooth loading
    setTimeout(() => {
      setPage(prev => prev + 1);
      setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore]);

  const reset = useCallback(() => {
    setPage(1);
    setDisplayedItems([]);
    setHasMore(true);
  }, []);

  return { displayedItems, hasMore, isLoading, loadMore, reset };
};

export default useInfiniteScroll;
