const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center gap-4 py-12">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-2 border-black/10 rounded-full" />
        <div className="absolute inset-0 border-2 border-pure-black rounded-full border-t-transparent animate-spin" />
      </div>
      <p className="text-sm uppercase tracking-widest text-medium-gray">
        Loading more stories
      </p>
    </div>
  );
};

export default LoadingSpinner;
