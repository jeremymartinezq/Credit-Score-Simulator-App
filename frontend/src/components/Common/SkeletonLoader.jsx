export const SkeletonCard = ({ className = "" }) => (
  <div className={`card animate-pulse ${className}`}>
    <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>
  </div>
);

export const SkeletonGauge = () => (
  <div className="card animate-pulse">
    <div className="w-64 h-64 bg-gray-200 rounded-full mx-auto mb-4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
    </div>
  </div>
);

export const SkeletonChart = () => (
  <div className="card animate-pulse">
    <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
    <div className="h-80 bg-gray-200 rounded"></div>
  </div>
);

export const SkeletonSliders = () => (
  <div className="card animate-pulse">
    <div className="space-y-6">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i}>
          <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-2 bg-gray-200 rounded mb-1"></div>
          <div className="flex justify-between">
            <div className="h-3 bg-gray-200 rounded w-12"></div>
            <div className="h-3 bg-gray-200 rounded w-12"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonHistory = () => (
  <div className="card animate-pulse">
    <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-4 bg-gray-100 rounded-lg">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonScenarios = () => (
  <div className="card animate-pulse">
    <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="p-4 border-2 border-gray-200 rounded-xl">
          <div className="h-12 w-12 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
        </div>
      ))}
    </div>
  </div>
);

export default {
  SkeletonCard,
  SkeletonGauge,
  SkeletonChart,
  SkeletonSliders,
  SkeletonHistory,
  SkeletonScenarios,
};

