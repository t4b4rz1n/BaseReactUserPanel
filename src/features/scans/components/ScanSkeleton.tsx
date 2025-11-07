import React from "react";

const ShimmerEffect: React.FC = () => (
  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
);

const ScanSkeletonItem: React.FC = () => (
  <div className="relative overflow-hidden bg-white/5 p-4 rounded-xl border border-white/10 h-18">
    <div className="flex flex-col md:flex-row justify-between items-center h-full gap-4">
      <div className="flex flex-col gap-2 w-full md:w-1/3">
        <div className="skeleton h-4 w-3/4"></div>
      </div>
      <div className="flex flex-col gap-2 w-full md:w-1/3">
        <div className="skeleton h-3 w-full"></div>
        <div className="skeleton h-2 w-full"></div>
      </div>
      <div className="hidden md:flex flex-col gap-2 w-full md:w-1/4">
        <div className="skeleton h-3 w-full"></div>
        <div className="skeleton h-3 w-3/4"></div>
      </div>
    </div>
    <ShimmerEffect />
  </div>
);

export const ScanSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => {
  return (
    <div className="space-y-4 mt-4">
      {Array.from({ length: count }).map((_, i) => (
        <ScanSkeletonItem key={i} />
      ))}
    </div>
  );
};

export default ScanSkeleton;
