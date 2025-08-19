"use client";

import { useUser } from "@stackframe/stack";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import React, { useEffect, useState } from "react";
import { UserDetailContext } from "@/context/UserDetailContext";

function Provider({ children }) {
  const user = useUser();
  const createNewUserMutation = useMutation(api.users.createNewUser);
  const [userDetail, setUserDetail] = useState(null);

  const CreateUser = async () => {
    if (!user) return;
    const data = {
      name: user.displayName ?? "Unknown",
      email: user.primaryEmail ?? "",
      picture: user.profileImageUrl ?? "",
    };
    const result = await createNewUserMutation(data);
    console.log("User created:", result);
    setUserDetail(result);
  };

  useEffect(() => {
    if (user) {
      CreateUser();
    }
  }, [user]);

  return (
    <div>
      <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
        {children}
      </UserDetailContext.Provider>
    </div>
  );
}

export default Provider;
