/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, AlertTriangle } from "lucide-react";
import { cn } from "../lib/utils";

interface UploadBoxProps {
  onFileSelect: (base64: string, mimeType: string) => void;
  onError: (errMsg: string) => void;
}

export default function UploadBox({ onFileSelect, onError }: UploadBoxProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    // Validate file type
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      onError("Format file tidak didukung. Gunakan PNG, JPG, JPEG, atau WEBP.");
      return;
    }

    // Validate size (5MB limit)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      onError("Ukuran gambar terlalu besar. Maksimal yang didukung adalah 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      if (base64) {
        onFileSelect(base64, file.type);
      } else {
        onError("Gagal membaca file gambar.");
      }
    };
    reader.onerror = () => {
      onError("Gagal membaca file gambar.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={onButtonClick}
      className={cn(
        "group relative flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-300",
        isDragActive
          ? "border-[#22c55e] bg-[#22c55e]/5 shadow-lg shadow-green-500/5"
          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/jpg, image/webp"
        onChange={handleChange}
        className="hidden"
      />

      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/5 bg-white/5 text-[#94a3b8] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#22c55e]/10 group-hover:text-[#22c55e]">
        <Upload className="h-6 w-6" />
      </div>

      <h3 className="mb-1 text-base font-semibold text-white">
        Upload Screenshot Saham Anda
      </h3>
      <p className="mb-4 text-xs text-[#94a3b8] max-w-sm">
        Drag & drop gambar ke sini, atau klik untuk memilih file dari komputer/HP Anda.
      </p>

      <div className="flex flex-wrap justify-center gap-3 text-xs text-[#94a3b8]">
        <span className="rounded bg-white/5 px-2 py-1">Stockbit</span>
        <span className="rounded bg-white/5 px-2 py-1">RTI Business</span>
        <span className="rounded bg-white/5 px-2 py-1">Ajaib</span>
        <span className="rounded bg-white/5 px-2 py-1">IPOT</span>
        <span className="rounded bg-white/5 px-2 py-1">MIRAE</span>
      </div>

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 text-[10px] text-[#94a3b8]">
        <AlertTriangle className="h-3 w-3 text-[#facc15]" />
        Mendukung PNG, JPG, JPEG, WEBP (Maksimal 5MB)
      </div>
    </div>
  );
}
