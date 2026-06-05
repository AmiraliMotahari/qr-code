import z from "zod";

export const urlSchema = z
  .string()
  .trim()
  .refine((v) => v.length > 0, "URL is required")
  .refine(
    (v) =>
      /^https?:\/\//i.test(v) ||
      /^www\./i.test(v) ||
      /^[\w-]+\.[\w.-]+/.test(v),
    "Looks invalid",
  );
