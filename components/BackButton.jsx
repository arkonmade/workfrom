"use client";

import { useRouter } from "next/navigation";
import { TbArrowNarrowLeft } from "react-icons/tb";

export default function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button type="button" onClick={handleBack} className="back" aria-label="Go back">
      <span className="icon">
        <TbArrowNarrowLeft />
      </span>
      <span>Go Back</span>
    </button>
  );
}
