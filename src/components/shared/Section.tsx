import { HTMLAttributes } from "react";

export default function Section({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={`py-20 mb-8 max-w-full flex items-center justify-center z-0 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
