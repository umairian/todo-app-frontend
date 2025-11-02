import * as yup from "yup";

export const todoSchema = yup.object().shape({
  title: yup
    .string()
    .required("Title is required")
    .max(255, "Title must not exceed 255 characters"),
  description: yup.string().nullable(),
  status: yup
    .string()
    .oneOf(["pending", "in_progress", "completed"], "Invalid status")
    .default("pending"),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high"], "Invalid priority")
    .default("medium"),
  due_date: yup.date().nullable(),
});

