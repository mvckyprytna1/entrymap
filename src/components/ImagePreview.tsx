/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, RefreshCw } from "lucide-react";

interface ImagePreviewProps {
  imageBase64: string;
  onClear: () => void;
}

export default function ImagePreview({ imageBase64, onClear }: ImagePreviewProps) {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-medium text-white">Preview Screenshot</h4>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 rounded-lg bg-red-500/10 px-2.5 py-1.5 text-xs font-semibold text-red-400 transition-colors duration-200 hover:bg-red-500/20"
        >
          <X className="h-3.5 w-3.5" />
          Hapus Gambar
        </button>
      </div>

      <div className="relative overflow-hidden rounded-xl bg-black flex justify-center max-h-96">
        <img
          src={imageBase64}
          alt="Stock screenshot preview"
          className="max-h-96 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
