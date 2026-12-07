import { z } from "zod";
import type { Status } from "@/src/generated/enums";

export const STATUSES = ["TODO", "WONT_DO", "COMPLETED"] as const satisfies readonly Status[];

export const ICONS = [
  "/joystick.svg",
  "/online-learning.svg",
  "/pingpong.svg",
  "/weightlifting.svg",
  "/ironing-board.svg",
  "/coffee-cup.svg",
] as const;

export type ActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const taskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Max 100 characters"),
  description: z
    .string()
    .trim()
    .max(500, "Max 500 characters")
    .optional()
    .transform((value) => value || null),
  icon: z.enum(ICONS).default("/coffee-cup.svg"),
  status: z.enum(STATUSES).default("TODO"),
});

export const updateTaskSchema = taskSchema.extend({
  idTask: z.coerce.number().int().positive(),
});

export const taskIdSchema = z.coerce.number().int().positive();

export const toFieldErrors = (error: z.ZodError) => z.flattenError(error).fieldErrors;
