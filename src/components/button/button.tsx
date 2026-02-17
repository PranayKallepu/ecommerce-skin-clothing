import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-neutral-800 transition-colors"
    >
      {children}
    </button>
  );
}
