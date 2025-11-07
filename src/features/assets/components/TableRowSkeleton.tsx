import React from "react";

interface TableRowSkeletonProps {
  columns: number;
}

export const TableRowSkeleton: React.FC<TableRowSkeletonProps> = ({
  columns,
}) => {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="py-4 px-2">
          <div className="h-4 bg-gray-700 rounded w-3/4"></div>
        </td>
      ))}
    </tr>
  );
};
