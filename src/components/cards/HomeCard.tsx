import React from "react";

export default function HomeCard({ data }: { data: any }) {
  return (
    <div className="border border-gray-400 rounded-lg p-4 bg-[#1f222880] text-center">
      <p>
        <i className={`${data?.icon} text-blue-600`}></i>
      </p>
      <p>{data?.title}</p>
      <p className="my-2 text-gray-300 text-sm">{data?.description}</p>
    </div>
  );
}
