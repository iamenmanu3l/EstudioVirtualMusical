import type { FC, ReactNode } from "react";

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export const CardHeader: FC<CardHeaderProps> = ({ children, className }) => {
  return <div className={`text-xl font-bold mb-2 ${className}`}>{children}</div>;
};
