"use client";

import React from "react";

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return (
    <div className="h-screen flex justify-center items-center flex-col gap-4">
      <div className="text-2xl">Ops nimadur xato ketdi</div>
      <div className="text-3xl">500</div>
      <div className="text-2xl">Bu errorning xabari: {error.message}</div>
    </div>
  );
};

export default Error;
