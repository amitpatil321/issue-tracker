import z from "zod";

const createIssueSchema = z.object({
    title: z
        .string({ required_error: "Title required" })
        .min(3, { message: "Title is too small" })
        .max(255, { message: "Title should be less than 255 characters long" }),
    description: z
        .string({ required_error: "Description is required" })
        .min(3, { message: "Description is too small" })
        .max(255, { message: "Description should be less than 255 characters long" })
});

export default createIssueSchema;