"use client";

import React from "react";
import { Button } from "@heroui/react";
import HomeCard from "@/src/components/cards/HomeCard";
import Link from "next/link";

export default function HomePage() {
  const cardsData = [
    {
      title: "AI Interviewer",
      description: "Adaptive Questions",
      icon: "ri-brain-fill",
    },

    {
      title: "AI Interviewer",
      description: "Adaptive Questions",
      icon: "ri-brain-fill",
    },
    {
      title: "AI Interviewer",
      description: "Adaptive Questions",
      icon: "ri-brain-fill",
    },
    {
      title: "AI Interviewer",
      description: "Adaptive Questions",
      icon: "ri-brain-fill",
    },
  ];
  return (
    <>
      <div className="my-12">
        <div>
          <p className="text-xs text-blue-600 border border-blue-600 rounded-full px-2 py-1 w-fit m-auto bg-blue-600/10">
            AI-Powered interview Prep
          </p>
        </div>

        <div className="my-12">
          <p className="text-6xl text-center">
            Ace your next <br />
            <span className="text-blue-600"> tecnical interview</span>
          </p>
          <p className="text-base text-center text-gray-300 mt-7">
            Practice with an AI interviewer that adapts to your skill level. Get
            real- <br />
            time feedback, scores, and actionable improvements.
          </p>
        </div>

        <div className="my-12 grid justify-center">
          <Button className=" bg-blue-500 text-white rounded-sm">
            <Link href={"/auth"} className="text-white">
              Get Started Free
            </Link>
          </Button>
        </div>

        <div className="my-12 grid grid-cols-4 gap-10">
          {cardsData?.map((item, index) => {
            return <HomeCard key={index} data={item} />;
          })}
        </div>
      </div>
    </>
  );
}
