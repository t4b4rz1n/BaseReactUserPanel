const AssetOverviewCard = ({
  icon,
  title,
  value,
}: {
  title: string;
  value: string;
  icon: JSX.Element;
}) => {
  return (
    <div className=" w-full sm:w-[48%] 2xl:w-[24%] flex flex-col gap-y-4 bg-white/5 border-2 border-white/5 hover:border-white/10 rounded-lg hover:shadow-lg transition-all duration-200 pt-6 pb-2.5 px-4">
      <div className="flex items-center gap-3">
        <div className="relative inline-block rounded-full">
          <span
            className="absolute -left-1.5 -top-1.5 size-12 rounded-full bg-primary/25 blur-lg "
         
          ></span>

          <span className="relative inline-block z-10">
            {icon}
          </span>
        </div>

        <span className="text-white text-lg font-bold">{value}</span>
      </div>
      <span className="text-lg text-white font-semibold">{title}</span>
    </div>
  );
};

export default AssetOverviewCard;
