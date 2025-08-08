"use client";

import { Phone } from "lucide-react";
import { Button } from "../../button";
import { useState } from "react";

function HotLine() {
  const [showHotline, setShowHotline] = useState(false);

  return (
    <div
      className="relative flex"
      onMouseEnter={() => setShowHotline(true)}
      onMouseLeave={() => setShowHotline(false)}
    >
      <Button
        variant="ghost"
        className={`h-20 w-20 justify-center items-center p-2 border hover:bg-primary rounded-none relative hover:text-white ${
          showHotline && "bg-primary text-white"
        }`}
      >
        <Phone className="h-14 w-14" />
      </Button>

      {showHotline && (
        <div className="absolute left-full top-0 h-20 flex items-center bg-primary px-6 text-white tracking-widest text-lg whitespace-nowrap">
          63343
        </div>
      )}
    </div>
  );
}

export default HotLine;
