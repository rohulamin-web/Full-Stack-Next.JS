// get a single blog;
export async function GET() {
  return Response.json({ message: "get a single blog " });
}

// update blog;
export async function PUT() {
  return Response.json({ message: "update blog" });
}

// delete blog;
export async function DELETE() {
  return Response.json({ message: "delete blog" });
}
