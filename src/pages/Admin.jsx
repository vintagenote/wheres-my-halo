import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Eye, Check, X, ImagePlus, Bold, Italic, List, Type } from 'lucide-react';
import { getPosts, addPost, deletePost } from '../data/posts';

const Admin = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(getPosts());
  const [isCreating, setIsCreating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [notification, setNotification] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    category: 'Fashion',
    featured: false,
  });

  const categories = ['Fashion', 'Photography', 'Style', 'Architecture', 'Design'];

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      showNotification('Title and content are required', 'error');
      return;
    }

    // Generate excerpt if not provided
    const excerpt = formData.excerpt.trim() || 
      formData.content.split('\n')[0].slice(0, 200) + '...';

    // Use default image if not provided
    const image = formData.image.trim() || 
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop';

    const newPost = addPost({
      ...formData,
      excerpt,
      image,
      author: "Where's My Halo?",
      readTime: `${Math.ceil(formData.content.split(' ').length / 200)} min read`,
    });

    setPosts(getPosts());
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      image: '',
      category: 'Fashion',
      featured: false,
    });
    setIsCreating(false);
    showNotification('Post published successfully!');
  };

  const handleDelete = (id) => {
    deletePost(id);
    setPosts(getPosts());
    setShowDeleteConfirm(null);
    showNotification('Post deleted successfully');
  };

  const insertFormatting = (format) => {
    const textarea = document.getElementById('content-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = formData.content;
    const selectedText = text.substring(start, end);

    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText || 'italic text'}*`;
        break;
      case 'list':
        formattedText = `\n- ${selectedText || 'list item'}\n- list item\n- list item`;
        break;
      default:
        return;
    }

    const newContent = text.substring(0, start) + formattedText + text.substring(end);
    setFormData(prev => ({ ...prev, content: newContent }));
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + formattedText.length, start + formattedText.length);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-off-white pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div>
            <h1 className="font-serif text-4xl font-semibold mb-2">Admin Dashboard</h1>
            <p className="text-medium-gray">Manage your blog posts</p>
          </div>
          <button
            onClick={() => setIsCreating(!isCreating)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-pure-black text-pure-white text-sm font-medium uppercase tracking-wider hover:bg-dark-gray transition-colors"
          >
            {isCreating ? <X size={18} /> : <Plus size={18} />}
            {isCreating ? 'Cancel' : 'New Post'}
          </button>
        </div>

        {/* Notification */}
        {notification && (
          <div className={`fixed top-24 right-6 z-50 px-6 py-4 rounded-lg shadow-lg animate-slide-up ${
            notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-pure-black text-white'
          }`}>
            <div className="flex items-center gap-2">
              <Check size={18} />
              {notification.message}
            </div>
          </div>
        )}

        {/* Create Post Form */}
        {isCreating && (
          <div className="bg-pure-white border border-black/5 p-8 mb-12 animate-scale-in">
            <h2 className="font-serif text-2xl font-semibold mb-6">Create New Post</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium uppercase tracking-wider mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter post title..."
                  className="w-full px-4 py-3 border border-black/10 focus:border-pure-black outline-none transition-colors font-serif text-xl"
                />
              </div>

              {/* Category & Featured */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium uppercase tracking-wider mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-black/10 focus:border-pure-black outline-none transition-colors bg-white"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleInputChange}
                      className="w-5 h-5 border border-black/20 rounded focus:ring-pure-black"
                    />
                    <span className="text-sm">Feature this post</span>
                  </label>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium uppercase tracking-wider mb-2">
                  Image URL
                </label>
                <div className="relative">
                  <ImagePlus className="absolute left-4 top-1/2 -translate-y-1/2 text-medium-gray" size={18} />
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full pl-12 pr-4 py-3 border border-black/10 focus:border-pure-black outline-none transition-colors"
                  />
                </div>
                <p className="text-xs text-medium-gray mt-1">
                  Leave empty to use a default image
                </p>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium uppercase tracking-wider mb-2">
                  Excerpt (optional)
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  placeholder="Brief summary of your post..."
                  rows={2}
                  className="w-full px-4 py-3 border border-black/10 focus:border-pure-black outline-none transition-colors resize-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium uppercase tracking-wider mb-2">
                  Content
                </label>
                
                {/* Formatting Toolbar */}
                <div className="flex items-center gap-2 p-2 border border-black/10 border-b-0 bg-soft-gray">
                  <button
                    type="button"
                    onClick={() => insertFormatting('bold')}
                    className="p-2 hover:bg-white rounded transition-colors"
                    title="Bold"
                  >
                    <Bold size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('italic')}
                    className="p-2 hover:bg-white rounded transition-colors"
                    title="Italic"
                  >
                    <Italic size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFormatting('list')}
                    className="p-2 hover:bg-white rounded transition-colors"
                    title="List"
                  >
                    <List size={16} />
                  </button>
                  <div className="w-px h-6 bg-black/10 mx-2" />
                  <span className="text-xs text-medium-gray flex items-center gap-1">
                    <Type size={14} />
                    Markdown supported
                  </span>
                </div>
                
                <textarea
                  id="content-textarea"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your story here..."
                  rows={12}
                  className="w-full px-4 py-3 border border-black/10 focus:border-pure-black outline-none transition-colors resize-y"
                />
              </div>

              {/* Submit */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  type="submit"
                  className="px-8 py-3 bg-pure-black text-pure-white text-sm font-medium uppercase tracking-wider hover:bg-dark-gray transition-colors"
                >
                  Publish Post
                </button>
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-8 py-3 border border-black/10 text-sm font-medium uppercase tracking-wider hover:border-pure-black transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Posts List */}
        <div className="bg-pure-white border border-black/5">
          <div className="p-6 border-b border-black/5">
            <h2 className="font-serif text-2xl font-semibold">All Posts</h2>
            <p className="text-sm text-medium-gray mt-1">
              {posts.length} {posts.length === 1 ? 'post' : 'posts'} published
            </p>
          </div>

          <div className="divide-y divide-black/5">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-6 flex items-start gap-4 hover:bg-off-white transition-colors group"
              >
                {/* Thumbnail */}
                <div className="w-20 h-20 flex-shrink-0 overflow-hidden bg-soft-gray">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase tracking-wider text-medium-gray">
                      {post.category}
                    </span>
                    {post.featured && (
                      <span className="px-2 py-0.5 bg-pure-black text-white text-xs uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-semibold truncate">
                    {post.title}
                  </h3>
                  <p className="text-sm text-medium-gray mt-1">
                    {post.date} · {post.readTime}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => navigate(`/post/${post.id}`)}
                    className="p-2 hover:bg-black/5 rounded-full transition-colors"
                    title="View"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(post.id)}
                    className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-medium-gray mb-4">No posts yet</p>
              <button
                onClick={() => setIsCreating(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-pure-black text-pure-white text-sm font-medium uppercase tracking-wider hover:bg-dark-gray transition-colors"
              >
                <Plus size={18} />
                Create your first post
              </button>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-pure-white p-8 max-w-md w-full animate-scale-in">
              <h3 className="font-serif text-2xl font-semibold mb-4">Delete Post?</h3>
              <p className="text-medium-gray mb-6">
                This action cannot be undone. The post will be permanently removed from your blog.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => handleDelete(showDeleteConfirm)}
                  className="flex-1 px-6 py-3 bg-red-500 text-white text-sm font-medium uppercase tracking-wider hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-6 py-3 border border-black/10 text-sm font-medium uppercase tracking-wider hover:border-pure-black transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
