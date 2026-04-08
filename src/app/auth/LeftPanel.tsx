import React from "react";

export default function LeftPanel() {
  const cardsData = [
    {
      num: "10k+",
      title: "Session",
    },
    {
      num: "10k+",
      title: "Session",
    },
    {
      num: "10k+",
      title: "Session",
    },
  ];
  return (
    <>
      <div className="bg-[#31363f] h-screen flex items-center justify-center">
        <div className="">
          <p className="text-5xl">
            Echo<span className="text-blue-500">Prep</span>
          </p>
          <p className="mt-6 text-gray-400">
            Simulate real technical interviews with AI. <br />
            Get scored, get feedback, get hired.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {cardsData.map((card, index) => (
              <div
                key={index}
                className="border border-gray-400 rounded-lg p-4 bg-[#1f222880] text-center"
              >
                <p>{card.num}</p>
                <p>{card.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
