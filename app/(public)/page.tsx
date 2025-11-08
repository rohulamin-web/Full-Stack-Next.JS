"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>
        <Image src="/image.jpg" alt="test" width={500} height={500} />

        <Button onClick={() => setCount(count + 1)}>{count}</Button>
      </h1>
    </div>
  );
}

export default HomePage;
