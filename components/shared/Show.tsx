import React from "react";
import { auth } from "@clerk/nextjs/server";

export async function Show({
  when,
  children,
}: {
  when: "signed-in" | "signed-out";
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (when === "signed-in" && userId) return <>{children}</>;
  if (when === "signed-out" && !userId) return <>{children}</>;
  return null;
}
