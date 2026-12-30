import { redirect } from "next/navigation";

import { config } from "@/server/config";

export const dynamic = "force-dynamic";

export function GET() {
  redirect(config.signInUrl);
}
