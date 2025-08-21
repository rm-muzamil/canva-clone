"use client";
import { usePathname } from "next/navigation";
import { WoekspaceMenu } from "../../../../../services/Options";
import { CirclePlus } from "lucide-react";

function Sidebar() {
  const path = usePathname();
  console.log(path);

  return (
    <div className="h-screen shadow-2xl bg-pink-50">
      {" "}
      <div className="flex items-center flex-col cursor-pointer">
        <CirclePlus className="bg-purple-600 text-white rounded-full" />
        <h2>Create</h2>
      </div>
      {WoekspaceMenu.map((menu, index) => (
        <div
          key={index}
          className={`flex flex-col group items-center mb-4 cursor-pointer rounded-2xl hover:bg-purple-100 ${menu.path == path && "bg-purple-100"}`}
        >
          <menu.icon
            className={`group-hover:text-purple-800 ${menu.path == path && "bg-purple-100"}`}
          />
          <h2
            className={`text-sm group-hover:text-shadow-purple-800 ${menu.path == path && "bg-purple-100"}`}
          >
            {menu.name}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
