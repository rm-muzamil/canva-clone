import { UserButton } from "@stackframe/stack";
import React from "react";

function WorkSpaceHeader() {
  return (
    <div className="flex justify-between h-[5rem] shadow-sm items-center">
      <h2>Logo</h2>
      <UserButton />
    </div>
  );
}

export default WorkSpaceHeader;
