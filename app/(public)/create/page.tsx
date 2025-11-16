import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createBlog } from "./action";

function CreateBlog() {
  return (
    <div className="max-w-3xl mx-auto">
      <form action={createBlog}>
        <Label htmlFor="terms">Title</Label>
        <Input type="text" placeholder="Title" name="title" />
        <Label htmlFor="terms" className="mt-3">
          Description
        </Label>
        <Textarea placeholder="Type your message here." name="description" />

        <Button className="mt-3">Create</Button>
      </form>
    </div>
  );
}

export default CreateBlog;
