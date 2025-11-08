import Link from "next/link";
import { Button } from "../ui/button";

function Header() {
  return (
    <div>
      <Button>
        <Link href="/">Home</Link>
      </Button>

      <Button>
        <Link href="/blog">Blog</Link>
      </Button>
      <Button>
        <Link href="/blog/single-blog">Blog Details</Link>
      </Button>
    </div>
  );
}

export default Header;
