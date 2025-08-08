/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "./ui/button";

interface ShareButtonProps {
  productName: string;
  productSlug: string;
  productDescription?: string;
  className?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  productName,
  productSlug,
  productDescription,
  className = "",
}) => {
  const [tooltipMessage, setTooltipMessage] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);

  const showTooltipMessage = (message: string) => {
    setTooltipMessage(message);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  };

  const handleShare = async () => {
    const productUrl = `${window.location.origin}/product/${productSlug}`;

    if (navigator.share) {
      // Use native share API if available (mobile devices)
      try {
        await navigator.share({
          title: productName,
          text: productDescription || productName,
          url: productUrl,
        });
      } catch (error: any) {
        // User cancelled sharing - don't show error for cancellation
        if (error?.name !== "AbortError") {
          showTooltipMessage("خطأ في المشاركة");
        }
      }
    } else {
      // Fallback: Copy link to clipboard
      try {
        await navigator.clipboard.writeText(productUrl);
        showTooltipMessage("تم النسخ");
      } catch {
        showTooltipMessage("خطأ في النسخ");
      }
    }
  };

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="outline"
        size="lg"
        className="w-full border-2 border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300 py-3"
        onClick={handleShare}
      >
        <Share2 className="w-5 h-5 mr-3" />
        مشاركة المنتج
      </Button>

      {/* Custom Tooltip */}
      {showTooltip && (
        <div
          className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-3 px-4 py-2 rounded-lg shadow-xl z-50 text-sm font-medium ${
            tooltipMessage === "تم النسخ"
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {tooltipMessage}
          <div
            className={`absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rotate-45 ${
              tooltipMessage === "تم النسخ" ? "bg-green-600" : "bg-red-600"
            }`}
          ></div>
        </div>
      )}
    </div>
  );
};

export default ShareButton;
