import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function ApartmentFrame({ children }: Props) {
  return (
    <div className="mx-auto h-[650px] overflow-hidden rounded-[32px] border-[6px] border-black bg-white">
      <div className="scroll-hidden h-full overflow-y-auto overscroll-contain">
        {children}
      </div>
    </div>
  );
}