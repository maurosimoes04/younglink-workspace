import { connection } from "next/server";
import { withAuth } from "@/lib/auth";
import { projectTags } from "@/lib/tags";

export const GET = withAuth(async () => {
  await connection();
  return Response.json(projectTags());
});
