import { connectToDB } from "@/lib/db";
import { Blog } from "@/model/blog.model";

// // retrieve all blogs
export async function GET() {
  await connectToDB();
  const blogs = await Blog.find();

  return Response.json({
    status: "success",
    message: "Blog retrieve successfully",
    data: blogs,
  });
}

// create a new blog
export async function POST(request: Request) {
  await connectToDB();

  const blog = await Blog.insertOne(await request.json());
  console.log(blog);

  return Response.json({
    status: "success",
    message: "Blog create successfully",
    data: blog,
  });
}
