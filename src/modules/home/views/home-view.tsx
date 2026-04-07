"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export const HomeView = () => {
  const {
    data: session,
    isPending, //loading state
    error, //error object
    refetch, //refetch the session
  } = authClient.useSession();
  if (session) {
    return (
      <div>
        <div>logged as {session.user.name}</div>
        <Button onClick={() => authClient.signOut()}>Sign out</Button>
      </div>
    );
  }
  if (isPending) {
    return <div>Loading...</div>;
  }
};
