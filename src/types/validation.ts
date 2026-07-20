import z from "zod";

export const form1Schema = z.object({
    Name: z.string(),
    Phone: z.number(),
    Email: z.email(),
    Message: z.string(),
    Subject: z.string()
})


export const form2Schema = z.object({
    FullName: z.string(),
    Email: z.email(),
    Size: z.string(),
    Budget: z.coerce.number(),
    Deadline: z.coerce.date(),
    Descriptions: z.string(),
})

export const loginSchema = z.object({
    email: z.email(),
    password: z.string()
})

export const registerSchema = z.object({
    email: z.email(),
    password: z.string(),
    userName: z.string()
})

export const postSchema = z.object({
    title: z.string(),
    content: z.string()
})

export const commentSchema = z.object( {
    text: z.string(),
    postId:z.string()
})


export const productSchema = z.object({
    title:z.string(),
    price:z.coerce.number(),
    sizes:z.string().optional(),
    description:z.string(),
    category:z.string()
})

