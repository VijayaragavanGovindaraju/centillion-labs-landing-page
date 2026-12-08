import { createMarkdownResponse } from "@/lib/markdown";

export async function GET() {
  return createMarkdownResponse();
}
