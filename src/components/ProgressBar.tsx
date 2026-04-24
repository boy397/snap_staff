"use client";

type Props = {
  percentage: number;
};

export default function ProgressBar({ percentage }: Props) {
  return (
    <div className="w-full">
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="mt-2 text-sm font-medium">
        {percentage}% Completed
      </p>
    </div>
  );
}