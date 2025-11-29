"use client";

import { createBlog } from "@/app/(public)/create/action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionState } from "react";

const initialState = {
  title: "",
  description: "",
};

function CreateBlogForm2() {
  const [state, formAction, pending] = useActionState(createBlog, initialState);
  console.log(formAction);

  return (
    <form action={createBlog}>
      <Label>Title</Label>
      <Input name="title" />
      <br />
      <br />
      <Label>Description</Label>
      <Input name="description" />
      <br />
      <br />
      <Button>Create</Button>
    </form>
  );
}

export default CreateBlogForm2;
