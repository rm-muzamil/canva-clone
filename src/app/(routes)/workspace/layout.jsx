import React from "react";
import WorkSpaceHeader from "./_components/WorkSpaceHeader";
import Sidebar from "./_components/Sidebar";

function WorkspaceLayout({ children }) {
  return (
    <div>
      <WorkSpaceHeader />
      <div className="flex">
        <Sidebar />
        {children}
      </div>
    </div>
  );
}

export default WorkspaceLayout;
