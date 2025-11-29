import { redirect } from "next/navigation";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

export const createBlog = async (formData: FormData) => {
  const validatedFields = schema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return errors;
  }

  redirect("/");

  // const res = await fetch("http://localhost:3000/api/blog", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify(blog),
  // });
  // console.log(res);
};
