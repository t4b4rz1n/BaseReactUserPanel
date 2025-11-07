// src/components/Pagination.tsx
import React from "react";
import { motion } from "framer-motion";
import { usePagination, DOTS } from "../hooks/usePagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Select from "./Select";

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalPage: number;
  currentPage: number;
  pageSize: number;
  onPageSizeChange?: (size: number) => void;
  siblingCount?: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalPage,
  pageSize,
  onPageSizeChange,
  siblingCount = 1,
  currentPage,
  className = "",
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalPage,
    siblingCount,
    pageSize,
  });

  if (currentPage === 0 || (paginationRange && paginationRange.length < 2)) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  const lastPage = paginationRange
    ? paginationRange[paginationRange.length - 1]
    : 1;
  const pageSizes = [10, 25, 50, 100];

  const justifyContentClass = onPageSizeChange
    ? "justify-between"
    : "justify-center";

  return (
    <div
      className={`flex flex-col md:flex-row items-center ${justifyContentClass} gap-4 py-4 px-2 rounded-2xl ${className}`}
    >
      {onPageSizeChange && (
        <div className="flex items-center gap-2 text-sm text-base-content/70">
          <Select
            menuPosition="top"
            value={pageSize.toString()}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            options={pageSizes.map((size) => ({
              label: size.toString(),
              value: size.toString(),
            }))}
          />
        </div>
      )}

      <div className="flex items-center gap-2">
        <motion.button
          onClick={onPrevious}
          disabled={currentPage === 1}
          className="btn btn-ghost btn-circle"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </motion.button>
        <div className="join">
          {paginationRange?.map((pageNumber, index) => {
            if (pageNumber === DOTS) {
              return (
                <button
                  key={DOTS + index}
                  className="join-item btn btn-disabled btn-ghost"
                >
                  &#8230;
                </button>
              );
            }

            return (
              <motion.button
                key={pageNumber}
                onClick={() => onPageChange(pageNumber as number)}
                className={`join-item btn ${
                  pageNumber === currentPage ? "btn-primary" : "btn-ghost"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {pageNumber}
              </motion.button>
            );
          })}
        </div>
        <motion.button
          onClick={onNext}
          disabled={currentPage === lastPage}
          className="btn btn-ghost btn-circle"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </motion.button>
      </div>
    </div>
  );
};

export default Pagination;
