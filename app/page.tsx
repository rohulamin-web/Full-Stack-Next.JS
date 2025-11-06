import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1> this is our home page</h1>
      <Button asChild>
        <Link href="/blog">To Blog Page</Link>
      </Button>
    </div>
  );
}
