import Link from "next/link";
import React from "react";

export default function PrimaryHeader() {
  return (
    <>
      <div className="w-[70%] mx-auto mb-10 flex justify-between items-center py-4">
        <div>
          <Link href={"/"}>EchoPrep</Link>
        </div>
        <div>
          <Link href={"/auth"}>Sign In</Link>
        </div>
      </div>
    </>
  );
}
