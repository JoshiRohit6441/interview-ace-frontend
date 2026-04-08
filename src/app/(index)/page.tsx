import React from "react";
import HomePage from "./HomePage";
import PrimaryFooter from "@/src/components/layout/footer/PrimaryFooter";
import PrimaryHeader from "@/src/components/layout/header/PrimaryHeader";

export default function page() {
  return (
    <>
      <PrimaryHeader />
      <div className="w-[70%] m-auto">
        <HomePage />
      </div>
      <PrimaryFooter />
    </>
  );
}
