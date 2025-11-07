import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader, X } from "lucide-react";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}

export interface Option {
  value: string | number;
  label: string;
}

interface AsyncSelectProps {
  value?: Option | Option[] | null;
  onChange: (value: Option | Option[] | null) => void;
  fetchOptions: (
    search: string,
    page: number
  ) => Promise<{ options: Option[]; hasMore: boolean }>;
  placeholder?: string;
  mode?: "single" | "multiple";
  label?: string;
  error?: string;
  className?: string;
}

const AsyncSelect = forwardRef<HTMLDivElement, AsyncSelectProps>(
  ({
    value,
    onChange,
    fetchOptions,
    placeholder = "Search and select...",
    mode = "multiple",
    label,
    error,
    className,
  }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [options, setOptions] = useState<Option[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");

    const selectedOptions = Array.isArray(value) ? value : value ? [value] : [];

    const useDebounce = <T,>(value: T, delay?: number): T => {
      const [debouncedValue, setDebouncedValue] = useState<T>(value);
      useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay || 500);
        return () => clearTimeout(timer);
      }, [value, delay]);
      return debouncedValue;
    };

    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const loadOptions = useCallback(
      async (search: string, pageNum: number) => {
        setIsLoading(true);
        try {
          const { options: newOptions, hasMore: newHasMore } =
            await fetchOptions(search, pageNum);
          setOptions((prev) =>
            pageNum === 1 ? newOptions : [...prev, ...newOptions]
          );
          setHasMore(newHasMore);
        } catch (err) {
          console.error("Failed to load options:", err);
        } finally {
          setIsLoading(false);
        }
      },
      [fetchOptions]
    );

    useEffect(() => {
      setPage(1);
      setOptions([]);
      loadOptions(debouncedSearchTerm, 1);
    }, [debouncedSearchTerm, loadOptions]);

    const handleUnselect = (option: Option) => {
      if (mode === "multiple") {
        const newSelection = selectedOptions.filter(
          (s) => s.value !== option.value
        );
        onChange(newSelection);
      } else {
        onChange(null);
      }
    };

    const handleSelect = (option: Option) => {
      if (mode === "multiple") {
        if (!selectedOptions.some((s) => s.value === option.value)) {
          onChange([...selectedOptions, option]);
        }
      } else {
        onChange(option);
        setIsOpen(false);
      }
      setSearchTerm("");
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
      const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
      if (
        scrollHeight - scrollTop - clientHeight < 50 &&
        hasMore &&
        !isLoading
      ) {
        const nextPage = page + 1;
        setPage(nextPage);
        loadOptions(debouncedSearchTerm, nextPage);
      }
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
      <div className="space-y-2" ref={dropdownRef}>
        {label && (
          <label className="block text-sm font-medium text-white/80">
            {label}
          </label>
        )}
        <div
          className={cn(
            "relative group flex items-center w-full min-h-[48px] p-1.5 flex-wrap gap-1.5 bg-white/5 border border-white/10 rounded-xl transition-all duration-300",
            isOpen && "border-primary ring-2 ring-primary/20",
            error && "border-red-500/50",
            className
          )}
          onClick={() => inputRef.current?.focus()}
        >
          <AnimatePresence>
            {selectedOptions.map((option) => (
              <motion.div
                key={option.value}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs font-mono font-bold bg-primary/20 text-primary border border-primary/30 max-w-52"
                title={option.label}
              >
                <span className="truncate">{option.label}</span>

                <button
                  type="button"
                  className="p-0.5 rounded-full hover:bg-white/20 flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnselect(option);
                  }}
                >
                  <X className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          <input
            ref={inputRef}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder={selectedOptions.length > 0 ? "" : placeholder}
            className="flex-1 bg-transparent px-2 outline-none placeholder:text-white/40 text-white min-w-[120px] h-full"
          />
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-10"
            >
              <div className="absolute top-2 w-full p-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl shadow-lg shadow-black/20">
                <div
                  className="max-h-[200px] overflow-y-auto custom-scrollbar"
                  onScroll={handleScroll}
                >
                  {isLoading && options.length === 0 ? (
                    <div className="flex justify-center p-2">
                      <Loader className="w-5 h-5 animate-spin text-primary" />
                    </div>
                  ) : (
                    options.map((option) => (
                      <div
                        key={option.value}
                        onClick={() => handleSelect(option)}
                        className="cursor-pointer flex items-center justify-between p-2 text-sm rounded-md hover:bg-white/10 text-white/90"
                      >
                        <span className="truncate" title={option.label}>
                          {option.label}
                        </span>
                        {selectedOptions.some(
                          (s) => s.value === option.value
                        ) && <Check className="w-4 h-4 text-primary" />}
                      </div>
                    ))
                  )}
                  {isLoading && options.length > 0 && (
                    <div className="flex justify-center p-2">
                      <Loader className="w-5 h-5 animate-spin text-primary" />
                    </div>
                  )}
                  {!isLoading && options.length === 0 && (
                    <div className="p-2 text-center text-sm text-white/50">
                      No results found.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

AsyncSelect.displayName = "AsyncSelect";
export default AsyncSelect;
