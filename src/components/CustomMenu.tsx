import React from "react";

interface Props {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  position?: string;
  customContent?: boolean; // New prop to indicate custom content structure
}

const CustomMenu = ({
  trigger,
  children,
  className,
  position,
  customContent = false,
}: Props) => {
  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className={`dropdown ${position || "dropdown-end"}`}
      onClick={handleMenuClick}
    >
      <div
        tabIndex={0}
        role="button"
        className="m-1"
        onClick={handleTriggerClick}
      >
        {trigger}
      </div>

      {customContent ? (
        <div
          tabIndex={0}
          className={`dropdown-content z-[50] shadow-2xl ${className || ""}`}
        >
          {children}
        </div>
      ) : (
        <ul
          tabIndex={0}
          className={`dropdown-content z-[50] menu p-2 shadow-xl bg-zinc-900/95 rounded-box  ${
            className || "w-72"
          }`}
        >
          {children}
        </ul>
      )}
    </div>
  );
};

export default CustomMenu;
