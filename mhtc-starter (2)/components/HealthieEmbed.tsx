'use client';
import { HEALTHIE_EMBED_URL } from "@/lib/config";
import { useEffect, useState } from "react";

export default function HealthieEmbed() {
  const [url, setUrl] = useState<string>("");
  useEffect(() => { setUrl(HEALTHIE_EMBED_URL); }, []);
  if (!url) return <div className="text-sm text-gray-500">Healthie embed URL not configured.</div>;
  return (
    <div className="w-full aspect-[16/10] border rounded-lg overflow-hidden bg-gray-50">
      <iframe src={url} title="Healthie Portal" className="w-full h-full" allow="clipboard-write; fullscreen;" referrerPolicy="no-referrer" />
    </div>
  );
}
