import { z } from "zod";

export const admissionSchema = z.object({
  fullName: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numero invalide"),
  program: z.string().min(2, "Formation requise"),
  level: z.enum(["Bachelor (Bac +3)", "Master / MBA (Bac +5)"]),
  message: z.string().min(10, "Message trop court")
});

export const contactSchema = z.object({
  fullName: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numero invalide"),
  message: z.string().min(10, "Message trop court")
});

export const newsletterSchema = z.object({
  email: z.string().email("Email invalide")
});

export type AdmissionInput = z.infer<typeof admissionSchema>;
