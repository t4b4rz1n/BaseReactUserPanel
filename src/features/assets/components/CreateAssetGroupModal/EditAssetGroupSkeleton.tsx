// src/features/assets/components/CreateAssetGroupModal/EditAssetGroupSkeleton.tsx

import React from "react";

const EditAssetGroupSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Tabs Skeleton */}
      <div className="flex space-x-2 bg-white/10 p-1 rounded-md mt-2">
        <div className="h-9 w-[calc(100%/2)] bg-white/10 rounded-md"></div>
        {/* <div className="h-11 w-full bg-white/10 rounded"></div> */}
      </div>

      {/* Name Field */}
      <div className="space-y-2">
        <div className="h-4 w-20 bg-white/10 rounded"></div>
        <div className="h-10 w-full bg-white/10 rounded-lg"></div>
      </div>

      {/* Root Domains Field */}
      <div className="space-y-2">
        <div className="h-4 w-28 bg-white/10 rounded"></div>
        <div className="h-24 w-full bg-white/10 rounded-lg"></div>
      </div>

      {/* Scheduling Section */}
      <div className="space-y-4 mb-8">
        <div className="h-20 w-full bg-white/10 rounded-lg"></div>
      </div>
    </div>
  );
};

export default EditAssetGroupSkeleton;
