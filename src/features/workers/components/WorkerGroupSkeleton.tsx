import React from "react";

const ShimmerEffect: React.FC = () => (
  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
);

export const WorkerGroupSkeleton: React.FC<{ count?: number }> = ({
  count = 6,
}) => {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl bg-white/5 p-6 border border-white/10 h-56" // h-72 معادل 18rem یا 288px
          >
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="skeleton h-24 w-24 shrink-0 rounded-full"></div>
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="skeleton h-4 w-3/4"></div>
                <div className="skeleton h-3 w-1/2"></div>
              </div>
            </div>
            <ShimmerEffect />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkerGroupSkeleton;
