import { tokenJson } from "@/lib/token-json";
export const dynamic = "force-static";
export const GET = () => Response.json(tokenJson());
