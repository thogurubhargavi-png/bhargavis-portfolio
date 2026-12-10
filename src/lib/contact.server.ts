import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { ContactInput } from "./contact-schema";

export async function saveContactSubmission(input: ContactInput): Promise<boolean> {
  const { error } = await supabaseAdmin.from("contact_submissions").insert(input);
  if (error) {
    console.error("contact_submissions insert failed:", error.message);
    return false;
  }
  return true;
}
