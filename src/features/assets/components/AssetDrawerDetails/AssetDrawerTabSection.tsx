import { ReactNode } from "react";

const AssetDrawerTabSection = ({
  title,
  children,
  icon,
}: {
  title: string;
  children: ReactNode;
  icon: JSX.Element;
}) => {
  return (
    <>
      <div className="collapse collapse-arrow bg-transparent">
        <input type="checkbox" defaultChecked />

        <div className="collapse-title p-4 flex items-center gap-3 bg-black/10 backdrop-blur-md rounded-xl">
          <span className="pb-0.5">{icon}</span>
          <h4 className="text-md font-semibold text-white">{title}</h4>
        </div>

        <div className="collapse-content mt-1 pt-4 transition-all duration-500 ease-out">
          {children}
        </div>
      </div>
    </>
  );
};

export default AssetDrawerTabSection;
