import React from "react";

export default function ImagePlaceholder({ expectedPath }: { expectedPath: string }) {
  return (
    <div className="w-full h-full min-h-[200px] border-2 border-dashed border-gray-400 flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm font-mono p-4 text-center break-all">
      {expectedPath}
    </div>
  );
}
