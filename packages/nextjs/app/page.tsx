"use client";

import { useEffect, useState } from "react";
import { formatEther } from "viem";
import { useAccount } from "wagmi";
import { Address } from "~~/components/scaffold-eth";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function Home() {
  const { address: connectedAddress } = useAccount();
  const [countdown, setCountdown] = useState("");
  const [glitchActive, setGlitchActive] = useState(false);

  // Read user's GM count
  const { data: gmCount } = useScaffoldReadContract({
    contractName: "GmToken",
    functionName: "gmCount",
    args: [connectedAddress],
  });

  // Read user's token balance
  const { data: balance } = useScaffoldReadContract({
    contractName: "GmToken",
    functionName: "balanceOf",
    args: [connectedAddress],
  });

  // Check if user can say gm
  const { data: canSayGm } = useScaffoldReadContract({
    contractName: "GmToken",
    functionName: "canSayGm",
    args: [connectedAddress],
  });

  // Read last gm time
  const { data: lastGmTime } = useScaffoldReadContract({
    contractName: "GmToken",
    functionName: "lastGmTime",
    args: [connectedAddress],
  });

  // Read leaderboard
  const { data: leaderboardData } = useScaffoldReadContract({
    contractName: "GmToken",
    functionName: "getLeaderboard",
  });

  // Write function to say gm
  const { writeContractAsync: sayGm, isPending } = useScaffoldWriteContract("GmToken");

  // Calculate countdown
  useEffect(() => {
    if (!lastGmTime || canSayGm) {
      setCountdown("");
      return;
    }

    const interval = setInterval(() => {
      const nextGmTime = Number(lastGmTime) + 24 * 60 * 60;
      const now = Math.floor(Date.now() / 1000);
      const diff = nextGmTime - now;

      if (diff <= 0) {
        setCountdown("Ready to say gm! 🌅");
        clearInterval(interval);
      } else {
        const hours = Math.floor(diff / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;
        setCountdown(`Next gm in: ${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastGmTime, canSayGm]);

  const handleSayGm = async () => {
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 300);
    try {
      await sayGm({
        functionName: "sayGm",
      });
    } catch (error) {
      console.error("Error saying gm:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white overflow-hidden cyber-grid">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#9B4DFF] rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00FFFF] rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10 flex items-center flex-col flex-grow pt-10">
        <div className="px-5 w-full max-w-4xl">
          <div className="text-center mb-12 float-up">
            <h1 className="text-7xl font-black mb-4 neon-glow" style={{ color: "#9B4DFF" }}>
              🌅 gm
            </h1>
            <p className="text-2xl font-bold neon-glow-cyan" style={{ color: "#00FFFF" }}>
              Say good morning, earn tokens daily!
            </p>
            <div className="mt-4 text-sm font-mono text-[#B8B8B8]">&gt; CYBERPUNK PROTOCOL ACTIVATED</div>
          </div>

          <div className="bg-black/40 border-2 border-[#9B4DFF] rounded-2xl px-8 py-10 mb-6 pulse-glow backdrop-blur-sm relative overflow-hidden">
            {/* Scan lines effect */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute inset-0 scan-lines bg-gradient-to-b from-transparent via-[#00FFFF] to-transparent"></div>
            </div>

            {!connectedAddress ? (
              <div className="text-center relative z-10">
                <p className="text-xl mb-4 text-[#00FFFF]">⚡ Connect your wallet to start earning gm tokens!</p>
              </div>
            ) : (
              <div className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-black/60 border border-[#9B4DFF] rounded-lg p-6 hover:border-[#00FFFF] transition-colors duration-300">
                    <div className="text-sm font-mono text-[#B8B8B8] mb-2">YOUR_GM_COUNT</div>
                    <div className="text-4xl font-black" style={{ color: "#9B4DFF" }}>
                      {gmCount?.toString() || "0"}
                    </div>
                  </div>
                  <div className="bg-black/60 border border-[#00FFFF] rounded-lg p-6 hover:border-[#9B4DFF] transition-colors duration-300">
                    <div className="text-sm font-mono text-[#B8B8B8] mb-2">TOKEN_BALANCE</div>
                    <div className="text-4xl font-black" style={{ color: "#00FFFF" }}>
                      {balance ? Number.parseFloat(formatEther(balance)).toFixed(2) : "0"}
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    className={`relative px-12 py-4 text-2xl font-black rounded-lg transition-all duration-300 ${
                      glitchActive ? "glitch-color" : ""
                    } ${
                      canSayGm
                        ? "bg-gradient-to-r from-[#9B4DFF] to-[#00FFFF] hover:shadow-lg hover:shadow-[#9B4DFF] text-black"
                        : "bg-gray-700 text-gray-400 cursor-not-allowed"
                    }`}
                    onClick={handleSayGm}
                    disabled={!canSayGm || isPending}
                  >
                    {isPending ? (
                      <span className="inline-block animate-spin">⚙️</span>
                    ) : canSayGm ? (
                      "☀️ SAY GM!"
                    ) : (
                      "✅ GM SAID TODAY"
                    )}
                  </button>
                  {countdown && (
                    <p className="mt-6 text-lg font-mono" style={{ color: "#00FFFF" }}>
                      &gt; {countdown}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="bg-black/40 border-2 border-[#00FFFF] rounded-2xl px-8 py-6 pulse-glow backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute inset-0 scan-lines bg-gradient-to-b from-transparent via-[#9B4DFF] to-transparent"></div>
            </div>

            <h2 className="text-4xl font-black mb-6 neon-glow-cyan relative z-10" style={{ color: "#00FFFF" }}>
              🏆 TOP GM-ERS
            </h2>

            <div className="overflow-x-auto relative z-10">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-[#9B4DFF]">
                    <th className="text-left py-3 px-4 font-mono text-[#9B4DFF]">RANK</th>
                    <th className="text-left py-3 px-4 font-mono text-[#9B4DFF]">ADDRESS</th>
                    <th className="text-right py-3 px-4 font-mono text-[#9B4DFF]">GM_COUNT</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardData && leaderboardData[0]?.length > 0 ? (
                    leaderboardData[0].slice(0, 10).map((addr, index) => (
                      <tr
                        key={addr}
                        className={`border-b border-[#9B4DFF]/30 hover:bg-[#9B4DFF]/10 transition-colors ${
                          index < 3 ? "bg-[#9B4DFF]/5" : ""
                        }`}
                      >
                        <td className="py-4 px-4">
                          <span className="text-2xl font-black">
                            {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-sm text-[#00FFFF]">
                          <Address address={addr} />
                        </td>
                        <td className="py-4 px-4 text-right font-black text-[#9B4DFF]">
                          {leaderboardData[1][index]?.toString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="text-center py-8 text-[#00FFFF] font-mono">
                        &gt; No gm-ers yet. Be the first! 🌅
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
