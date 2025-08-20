import type { FC, ReactNode } from "react";

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export const CardContent: FC<CardContentProps> = ({ children, className = "" }) => {
  return <div className={`text-gray-700 ${className}`}>{children}</div>;
};