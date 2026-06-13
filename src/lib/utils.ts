/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function cn(...classes: (string | undefined | null | boolean | number)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatIdr(num: number | null | undefined): string {
  if (num === null || num === undefined || isNaN(num)) return "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatPercent(num: number | null | undefined): string {
  if (num === null || num === undefined || isNaN(num)) return "-";
  const sign = num > 0 ? "+" : "";
  return `${sign}${num.toFixed(2)}%`;
}

export function formatVolume(num: number | null | undefined): string {
  if (num === null || num === undefined || isNaN(num)) return "-";
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(2)}M Lot`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K Lot`;
  }
  return `${num} Lot`;
}

export function formatValue(num: number | null | undefined): string {
  if (num === null || num === undefined || isNaN(num)) return "-";
  if (num >= 1000000000) {
    return `${(num / 1000000000).toFixed(2)}B IDR`;
  }
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(2)}M IDR`;
  }
  return formatIdr(num);
}
