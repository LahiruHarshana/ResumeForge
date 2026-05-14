"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Card, CardContent } from "@/components/ui/card";

export function QRCodeCard({ url }: { url?: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    if (!url) return;
    QRCode.toDataURL(url).then(setSrc).catch(() => setSrc(""));
  }, [url]);
  if (!url || !src) return null;
  return (
    <Card>
      <CardContent>
        <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-600">Share</p>
        <h3 className="mb-4 mt-1 text-xl font-light uppercase tracking-tight text-foreground">QR code</h3>
        <div className="inline-block bg-white p-3">
          <img src={src} alt="Public resume QR code" className="h-32 w-32" />
        </div>
      </CardContent>
    </Card>
  );
}
