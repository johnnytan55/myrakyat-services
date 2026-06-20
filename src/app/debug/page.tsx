import type { Metadata } from "next";
import { getAllFlags } from "@/lib/flags";

export const metadata: Metadata = {
  title: "Debug — Bug Flag States",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DebugPage() {
  const flags = getAllFlags();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Debug — Bug Flag States
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Current state of all feature flags. Toggle via environment variables.
        </p>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 font-semibold text-gray-700">Flag</th>
                <th className="px-4 py-3 font-semibold text-gray-700">State</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Env Var</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(flags).map(([flag, isOn]) => (
                <tr key={flag} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-xs font-medium text-gray-800">
                    {flag}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isOn
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {isOn ? "ON (bug active)" : "OFF (fixed)"}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[10px] text-gray-500">
                    NEXT_PUBLIC_BUG_{flag}={isOn ? "on" : "off"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Set any flag to &quot;off&quot; in .env.local and restart the dev server to see the fix.
        </p>
      </div>
    </div>
  );
}
