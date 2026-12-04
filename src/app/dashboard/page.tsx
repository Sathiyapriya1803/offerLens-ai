
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../utils/supabase/client";

type Analysis = {
  id: string;
  company_name: string;
  risk_score: number;
  risk_level: string;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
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
          .select("id, company_name, risk_score, risk_level, created_at")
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
              : "Unable to load dashboard."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [supabase, router]);

  const total = analyses.length;

  const highRisk = analyses.filter(
    (item) => item.risk_level === "HIGH RISK"
  ).length;

  const mediumRisk = analyses.filter(
    (item) => item.risk_level === "MEDIUM RISK"
  ).length;

  const lowRisk = analyses.filter(
    (item) => item.risk_level === "LOW RISK"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              OfferLens Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Overview of your job offer safety analyses.
            </p>
          </div>

          <Link
            href="/analyze"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + Analyse New Offer
          </Link>
        </div>

        {loading && (
          <p className="mt-10 text-slate-600">
            Loading dashboard...
          </p>
        )}

        {error && (
          <p className="mt-8 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

              <div className="bg-white rounded-xl p-6 shadow border">
                <p className="text-slate-500 font-medium">
                  Total Analyses
                </p>
                <h2 className="text-4xl font-bold text-indigo-600 mt-3">
                  {total}
                </h2>
              </div>

              <div className="bg-white rounded-xl p-6 shadow border">
                <p className="text-slate-500 font-medium">
                  High Risk
                </p>
                <h2 className="text-4xl font-bold text-red-600 mt-3">
                  {highRisk}
                </h2>
              </div>

              <div className="bg-white rounded-xl p-6 shadow border">
                <p className="text-slate-500 font-medium">
                  Medium Risk
                </p>
                <h2 className="text-4xl font-bold text-amber-600 mt-3">
                  {mediumRisk}
                </h2>
              </div>

              <div className="bg-white rounded-xl p-6 shadow border">
                <p className="text-slate-500 font-medium">
                  Low Risk
                </p>
                <h2 className="text-4xl font-bold text-green-600 mt-3">
                  {lowRisk}
                </h2>
              </div>

            </div>

            <section className="mt-10 bg-white rounded-xl border shadow-sm p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Recent Analyses
              </h2>

              {analyses.length === 0 ? (
                <p className="mt-5 text-slate-500">
                  No analyses available yet. Start by analysing an offer.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {analyses.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap justify-between items-center gap-3 border-b pb-4"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {item.company_name}
                        </p>
                        <p className="text-sm text-slate-500">
                          {new Date(item.created_at).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-slate-800">
                          {item.risk_score}/100
                        </p>
                        <p
                          className={`text-sm font-semibold ${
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
                  ))}
                </div>
              )}

              <Link
                href="/history"
                className="inline-block mt-6 text-indigo-600 font-semibold hover:underline"
              >
                View All Analysis History →
              </Link>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
