"use client";

import { useRouter } from "next/navigation";
import { TbArrowNarrowLeft } from "react-icons/tb";

export default function BackButton() {
  const router = useRouter();

  return (
    <button onClick={() => router.back()} className="back">
      <span className="icon">
        <TbArrowNarrowLeft />
      </span>
      <span>Go Back</span>
    </button>
  );
}
