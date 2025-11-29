import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";

function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="flex justify-center mt-6">
        <Button>
          <Link href="/">Home</Link>
        </Button>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default Layout;
