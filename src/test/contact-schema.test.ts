import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

describe("contact form rules", () => {
  it("accepts a name, a valid email and a message", () => {
    const r = contactSchema.safeParse({ name: " Asha ", email: "asha@example.com", message: "Hello" });
    expect(r.success && r.data.name).toBe("Asha");
  });

  it("rejects a missing name, an invalid email or an empty message", () => {
    expect(contactSchema.safeParse({ name: "", email: "a@b.co", message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "A", email: "not-an-email", message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "A", email: "a@b.co", message: "   " }).success).toBe(false);
  });
});
