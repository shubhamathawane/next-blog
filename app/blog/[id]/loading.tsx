export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="h-6 w-32 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Article Skeleton */}
        <article className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-12">
          <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          
          <div className="p-8 sm:p-12">
            {/* Meta skeleton */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full animate-pulse"></div>
              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
            </div>

            {/* Title skeleton */}
            <div className="space-y-3 mb-6">
              <div className="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
              <div className="h-10 w-3/4 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
            </div>

            {/* Content skeleton */}
            <div className="space-y-3">
              <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
              <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
              <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
            </div>
          </div>
        </article>

        {/* Comments Skeleton */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="p-8 sm:p-12">
            <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded animate-pulse mb-8"></div>
            
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border-l-4 border-slate-300 dark:border-slate-700 pl-6 py-4 bg-slate-50 dark:bg-slate-800/50 rounded-r-lg"
                >
                  <div className="space-y-2 mb-2">
                    <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                    <div className="h-3 w-48 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                    <div className="h-3 w-4/5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
