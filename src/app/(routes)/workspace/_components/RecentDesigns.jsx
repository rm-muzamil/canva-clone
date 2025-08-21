"use client";
import React, { useState } from "react";

function RecentDesigns() {
  const [designList, setDesignList] = useState([]);
  return (
    <div>
      <h2>Recent Designs</h2>
      {designList.length == 0 ? (
        <div>
          <button>+ Create New</button>
        </div>
      ) : null}
    </div>
  );
}

export default RecentDesigns;
