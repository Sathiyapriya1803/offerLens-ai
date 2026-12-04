
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../utils/supabase/client";

type Analysis = {
  id: string;
  company_name: string;
  job_role: string | null;
  website: string | null;
  risk_score: number;
  risk_level: string;
  warnings: string[] | null;
  created_at: string;
};

export default function HistoryPage() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          router.replace("/login");
          return;
        }

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) throw userError;

        if (!user) {
          router.replace("/login");
          return;
        }

        const { data, error: fetchError } = await supabase
          .from("offer_analyses")
          .select("*")
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        if (active) {
          setAnalyses((data || []) as Analysis[]);
        }
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load analysis history."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHistory();

    return () => {
      active = false;
    };
  }, [supabase, router]);

  async function deleteAnalysis(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this analysis?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("offer_analyses")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      setAnalyses((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete analysis."
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <Link
          href="/dashboard"
          className="text-indigo-600 font-semibold hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-8 mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Analysis History
          </h1>

          <p className="text-slate-500 mt-2">
            View your previously saved job and internship offer analyses.
          </p>
        </div>

        {loading && (
          <p className="text-slate-600 mt-8">
            Loading analysis history...
          </p>
        )}

        {error && (
          <p className="mt-6 rounded-lg bg-red-100 p-4 text-red-700 break-words">
            {error}
          </p>
        )}

        {!loading && !error && analyses.length === 0 && (
          <div className="bg-white border rounded-xl p-8 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              No Saved Analyses
            </h2>

            <p className="text-slate-500 mt-3">
              You haven't saved any job offer analyses yet.
            </p>

            <Link
              href="/analyze"
              className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Analyse New Offer
            </Link>
          </div>
        )}

        {!loading && analyses.length > 0 && (
          <div className="space-y-6">
            {analyses.map((item) => (
              <section
                key={item.id}
                className="bg-white border rounded-xl shadow-sm p-6"
              >
                <div className="flex flex-wrap justify-between items-start gap-4">

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {item.company_name}
                    </h2>

                    <p className="text-slate-600 mt-2">
                      Role: {item.job_role || "Not provided"}
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      Date:{" "}
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>

                    {item.website && (
                      <p className="text-sm text-indigo-600 mt-2 break-all">
                        Website: {item.website}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-indigo-600">
                      {item.risk_score}/100
                    </p>

                    <p
                      className={`font-bold mt-1 ${
                        item.risk_level === "HIGH RISK"
                          ? "text-red-600"
                          : item.risk_level === "MEDIUM RISK"
                          ? "text-amber-600"
                          : "text-green-600"
                      }`}
                    >
                      {item.risk_level}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t pt-5">
                  <h3 className="font-bold text-slate-800 mb-3">
                    Detected Warning Signs
                  </h3>

                  {Array.isArray(item.warnings) &&
                  item.warnings.length > 0 ? (
                    <ul className="space-y-2">
                      {item.warnings.map((warning, index) => (
                        <li
                          key={index}
                          className="bg-red-50 text-red-700 p-3 rounded-lg"
                        >
                          ⚠ {warning}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500">
                      No warning signs recorded.
                    </p>
                  )}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => deleteAnalysis(item.id)}
                    disabled={deletingId === item.id}
                    className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg font-semibold"
                  >
                    {deletingId === item.id
                      ? "Deleting..."
                      : "Delete Analysis"}
                  </button>
                </div>
              </section>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
