import React, { type ReactNode } from "react";

interface MobileFrameProviderProps {
  children: ReactNode;
}

export const MobileFrameProvider: React.FC<MobileFrameProviderProps> = ({
  children,
}) => {
  return (
    <div className="mx-auto w-full max-w-[390px] min-h-screen bg-white border border-gray-200 shadow-md">
      {children}
    </div>
  );
};
