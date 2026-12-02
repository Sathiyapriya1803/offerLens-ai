
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "../../utils/supabase/client";

type Analysis = {
  id: string;
  company_name: string;
  job_role: string | null;
  website: string | null;
  risk_score: number;
  risk_level: string;
  warnings: string[];
  created_at: string;
};

export default function HistoryPage() {
  const [supabase] = useState(() => createClient());
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function getHistory() {
    try {
      setLoading(true);
      setError("");

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        setError("Please log in to view your analysis history.");
        return;
      }

      const { data, error: historyError } = await supabase
        .from("offer_analyses")
        .select("*")
        .order("created_at", { ascending: false });

      if (historyError) throw historyError;

      setAnalyses((data || []) as Analysis[]);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getHistory();
  }, []);

  async function deleteAnalysis(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const { error: deleteError } = await supabase
        .from("offer_analyses")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      setAnalyses((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err: unknown) {
      alert(
        err instanceof Error ? err.message : "Unable to delete analysis."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/analyze"
          className="text-blue-600 font-semibold hover:underline"
        >
          ← Back to Analysis
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Analysis History
        </h1>

        <p className="mt-2 text-slate-600">
          View your previously saved job and internship offer analyses.
        </p>

        {loading && (
          <p className="mt-8 text-slate-600">Loading your history...</p>
        )}

        {error && (
          <p className="mt-8 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && analyses.length === 0 && (
          <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
            <h2 className="text-xl font-semibold text-slate-800">
              No analyses yet
            </h2>
            <p className="mt-2 text-slate-600">
              Analyze an offer and save it to see it here.
            </p>
            <Link
              href="/analyze"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
            >
              Analyze an Offer
            </Link>
          </div>
        )}

        <div className="mt-8 space-y-5">
          {analyses.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-slate-900">
                  {item.company_name}
                </h2>

                <span
                  className={`rounded-full px-4 py-1 text-sm font-semibold ${
                    item.risk_level === "HIGH RISK"
                      ? "bg-red-100 text-red-700"
                      : item.risk_level === "MEDIUM RISK"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.risk_level}
                </span>
              </div>

              <p className="mt-2 text-slate-600">
                Role: {item.job_role || "Not specified"}
              </p>

              <p className="mt-1 text-slate-500">
                Date: {new Date(item.created_at).toLocaleString()}
              </p>

              <p className="mt-4 font-semibold text-slate-800">
                Risk Score: {item.risk_score}/100
              </p>

              <div className="mt-3">
                <p className="font-semibold text-slate-800">
                  Warning Signs:
                </p>

                {item.warnings?.length > 0 ? (
                  <ul className="mt-2 list-disc pl-6 text-slate-600">
                    {item.warnings.map((warning, index) => (
                      <li key={index}>{warning}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-slate-600">
                    No warning signs detected.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => deleteAnalysis(item.id)}
                disabled={deletingId === item.id}
                className="mt-5 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deletingId === item.id ? "Deleting..." : "Delete Analysis"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
