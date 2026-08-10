import { POST as createLead } from "../leads/route";

export async function POST(request: Request) {
  return createLead(request);
}
