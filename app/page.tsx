"use client";

import { useState } from "react";

export default function Home() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState("");

  const WEBHOOK_URL = "/api/send-tracking";

  const sendTrackingNumber = async () => {
    if (!trackingNumber.trim()) return;

    setLoading(true);
    setStatus(null);
    setError("");

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tracking_number: trackingNumber,
        }),
      });

      const data = await res.json();

      // EXPECTED: backend returns { status: "installed" }
      if (data?.status) {
        setStatus(data.status);
      } else {
        setError("No status found");
      }
    } catch (error) {
      console.error(error);
      setError("Failed to fetch status");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendTrackingNumber();
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h1 className="text-white text-3xl font-bold text-center mb-6">
          Track Status
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="AQ-XXXX"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
          />

          <button
            onClick={sendTrackingNumber}
            disabled={loading}
            className="w-full bg-white text-black font-semibold rounded-xl py-3 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Checking..." : "Check Status"}
          </button>

          {/* STATUS DISPLAY */}
          {status && (
            <div className="bg-green-500/10 border border-green-500 text-green-400 rounded-xl p-3 text-center">
              Status: {status}
            </div>
          )}

          {/* ERROR DISPLAY */}
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 rounded-xl p-3 text-center">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}