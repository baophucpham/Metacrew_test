import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function PageContainer({ children, className = "" }: Props) {
  return (
    <div className={`mx-auto w-full max-w-[980px] px-4 ${className}`}>
      {children}
    </div>
  );
}