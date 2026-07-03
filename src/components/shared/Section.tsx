import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
}

export default function Section({
  id,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="py-20 mb-8  max-w-full flex items-center justify-center  z-0 overflow-hidden"
    >
      {children}
    </section>
  );
}