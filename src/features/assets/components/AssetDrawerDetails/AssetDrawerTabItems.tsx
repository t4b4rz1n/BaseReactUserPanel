const AssetDrawerTabItems = ({
  isActive,
  animatedIcon,
  label,
  onClick,
}: {
  isActive: boolean;
  animatedIcon: JSX.Element;
  label: string;
  onClick: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className={`tab !rounded-none flex items-center gap-3 py-2 
    relative z-10 
    ${
      isActive ? "border-b-2 border-b-primary !text-white" : "border-b border-transparent text-white/50"
    }`}
    >
      <span className="pb-0.5">

      {animatedIcon}
      </span>
      <span className="font-bold">{label}</span>
    </div>
  );
};

export default AssetDrawerTabItems;
