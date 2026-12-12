"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, Wallet } from "lucide-react";
import { api, WebWallet } from "@/services/api";
import { getStoredUser } from "@/utils/auth";

interface WalletDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginClick?: () => void;
}

export const WalletDrawer: React.FC<WalletDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [wallet, setWallet] = useState<WebWallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchWallet = useCallback(async () => {
    const user = getStoredUser();
    const targetPhone = (user?.phone ?? user?.identifier ?? "").trim();
    if (!targetPhone) return;

    setIsLoading(true);
    try {
      const data = await api.getWallet({
        phone: targetPhone,
        userId: user?.id,
        email: user?.email,
        name: user?.name,
      });
      setWallet(data.wallet);
    } catch {
      // silent
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    fetchWallet();
    const id = setInterval(fetchWallet, 5000);
    return () => clearInterval(id);
  }, [isOpen, fetchWallet]);

  if (!isOpen) return null;

  const formatINR = (val: number) =>
    `₹${Number(val || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 px-5 py-4 flex items-center gap-3 min-w-[220px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow">
          <Wallet className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
            Wallet Balance
          </div>
          <div className="text-xl font-black text-slate-900 leading-tight">
            {isLoading && !wallet ? "…" : formatINR(wallet?.balance ?? 0)}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};