import { notFound } from "next/navigation";
import PixelTest from "./pixel-test";

export const dynamic = "force-dynamic";

export default function PixelPreviewPage() {
  const preview = process.env.VERCEL_ENV === "preview";
  const localhost = process.env.NODE_ENV === "development" && !process.env.VERCEL_ENV;
  const pixelId = process.env.META_PIXEL_ID ?? "";

  // Never run in production and never enable as a side effect of a deploy.
  if (!(preview || localhost) || process.env.META_PIXEL_PREVIEW_ENABLED !== "true" ||
      !/^\d{10,20}$/.test(pixelId)) {
    notFound();
  }

  return <PixelTest pixelId={pixelId} />;
}
