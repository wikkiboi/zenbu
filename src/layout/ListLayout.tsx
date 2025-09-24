import React from "react";

interface ListLayoutProps {
  children: React.ReactNode;
  isFetching: boolean;
}

// bg-[#282a36]
export default function ListLayout({ children, isFetching }: ListLayoutProps) {
  return (
    <div
      className={`grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 mx-auto max-w-7xl rounded-xl p-3 sm:p-4 items-start bg-base-100 shadow-md ${
        isFetching ? "opacity-50" : "opacity-100"
      }`}
    >
      {children}
    </div>
  );
}
