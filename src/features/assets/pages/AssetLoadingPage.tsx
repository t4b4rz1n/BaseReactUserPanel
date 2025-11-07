export const ChartsLoadingSkeleton = () => {
  return (
    <div className="mt-6">
      <div className="flex items-center flex-wrap xl:flex-nowrap justify-between gap-7">
        <div className="skeleton w-full sm:w-[47.5%] 2xl:w-[24%] h-32 bg-white/5"></div>{" "}
        <div className="skeleton w-full sm:w-[47.5%] 2xl:w-[24%]  h-32 bg-white/5"></div>
        <div className="skeleton w-full sm:w-[47.5%] 2xl:w-[24%]  h-32 bg-white/5"></div>
        <div className="skeleton w-full sm:w-[47.5%] 2xl:w-[24%]  h-32 bg-white/5"></div>
      </div>
      <div className="flex items-center justify-between flex-wrap lg:flex-nowrap gap-7 mt-10">
        <div className="skeleton w-full lg:w-2/4 bg-white/5 h-[25rem]"></div>
        <div className="skeleton w-full lg:w-2/4 bg-white/5 h-[25rem]"></div>
      </div>
      <div className="mt-6">
        <div className="skeleton w-full bg-white/5 h-[25rem]"></div>
      </div>
    </div>
  );
};

export default ChartsLoadingSkeleton;
