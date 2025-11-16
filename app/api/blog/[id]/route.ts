import { connectToDB } from "@/lib/db";
import { Blog } from "@/model/blog.model";

// get a single blog;
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await connectToDB();

  const updateBlog = await Blog.find({ _id: id });

  return Response.json({
    status: "success",
    message: "blog retrieve successfully",
    data: updateBlog,
  });
}

// update blog;
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await Blog.findByIdAndUpdate(id, await request.json());

  return Response.json({
    status: "success",
    message: "blog updated successfully",
  });
}

// delete blog;
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await Blog.findByIdAndDelete(id);

  return Response.json({
    status: "success",
    message: "blog removed successfully",
  });
}
