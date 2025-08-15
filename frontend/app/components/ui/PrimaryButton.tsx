import * as React from "react";
import { Button } from "./button";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export function PrimaryButton({ children, onClick }: PrimaryButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="w-full bg-black text-white rounded-full py-6 text-lg font-interMedium hover:bg-gray-900 transition-colors"
    >
      {children}
    </Button>
  );
}
