/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Shield } from "lucide-react";

export default function DisclaimerBox() {
  return (
    <div className="rounded-xl border border-white/5 bg-white/5 p-4 text-[11px] leading-relaxed text-[#94a3b8]">
      <div className="mb-1 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#94a3b8]">
        <Shield className="h-3.5 w-3.5" />
        Analisis Mandiri (Disclaimer)
      </div>
      Analisis dari EntryMap V2 merupakan hasil hitung matematis berdasarkan screenshot dan parameter input yang diisikan. Sistem ini merupakan alat bantu navigasi bursa, bukan pemberi sinyal investasi pasti, instruksi pom-pom, ataupun jaminan keuntungan. Keputusan investasi, risiko cut-loss, dan cuan sepenuhnya berada di tangan Anda secara mandiri (DYOR - Do Your Own Research).
    </div>
  );
}
