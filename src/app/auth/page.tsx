import React from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

export default function page() {
  return (
    <>
      <div className="grid grid-cols-2">
        <LeftPanel />
        <RightPanel />
      </div>
    </>
  );
}
