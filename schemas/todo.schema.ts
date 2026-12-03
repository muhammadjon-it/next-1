
import { z } from "zod";

export const todoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100),

  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(1000),

  priority: z.enum(["low", "medium", "high"]),

  dueDate: z.string(),

  images: z
    .custom<FileList>(
      (files) =>
        typeof FileList !== "undefined" &&
        files instanceof FileList
    )
    .optional(),
});

export const createTodoSchema = todoSchema.refine(
  (values) => {
    const files = values.images;

    return (
      !!files &&
      files.length >= 1 &&
      files.length <= 5 &&
      Array.from(files).every(
        (file) =>
          file.size <= 5 * 1024 * 1024 &&
          /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)
      )
    );
  },
  {
    path: ["images"],
    message: "Select 1–5 valid images, maximum 5 MB each",
  }
);

export type TodoFormValues = z.infer<typeof todoSchema>;
