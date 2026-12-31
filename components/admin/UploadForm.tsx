"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { uploadImage } from "@/app/admin/actions";

export default function UploadForm() {
  const [message, setMessage] = React.useState("");
  const router = useRouter();
  return (
    <label className="inline-flex flex-wrap items-center gap-4">
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="border border-line p-2 text-[14px]"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setMessage("Uploading…");
          const f = new FormData();
          f.set("file", file);
          const result = await uploadImage(f);
          setMessage(result.error ?? "Uploaded.");
          router.refresh();
        }}
      />
      <span role="status" className="text-[14px] text-forest">{message}</span>
    </label>
  );
}
