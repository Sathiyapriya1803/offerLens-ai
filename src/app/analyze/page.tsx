
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../utils/supabase/client";

interface CompanyVerification {
  status: string;
  website_provided: boolean;
  website_format_valid: boolean | null;
  website_domain: string | null;
  message: string;
}

export default function AnalyzePage() {
  const supabase = createClient();
  const router = useRouter();

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");

  const [warnings, setWarnings] = useState<string[] | null>(null);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [companyObservations, setCompanyObservations] = useState<string[]>([]);
  const [companyVerification, setCompanyVerification] =
    useState<CompanyVerification | null>(null);

  const [explanation, setExplanation] = useState("");
  const [score, setScore] = useState(0);
  const [riskLevel, setRiskLevel] = useState("");

  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [analysisError, setAnalysisError] = useState("");

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/login");
    router.refresh();
  }

  async function analyzeOffer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setAnalyzing(true);
    setAnalysisError("");
    setWarnings(null);
    setRecommendations([]);
    setCompanyObservations([]);
    setCompanyVerification(null);
    setSaved(false);
    setSaveMessage("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          role,
          website,
          description,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "AI analysis failed.");
      }

      if (
        !Array.isArray(result.warnings) ||
        !Array.isArray(result.recommendations) ||
        typeof result.risk_score !== "number" ||
        !["LOW RISK", "MEDIUM RISK", "HIGH RISK"].includes(
          result.risk_level
        )
      ) {
        throw new Error("Gemini returned an invalid analysis format.");
      }

      setWarnings(result.warnings);
      setRecommendations(result.recommendations);
      setCompanyObservations(
        Array.isArray(result.company_observations)
          ? result.company_observations
          : []
      );
      setCompanyVerification(result.company_verification || null);

      setExplanation(result.explanation || "AI analysis completed.");
      setScore(Math.max(0, Math.min(100, result.risk_score)));
      setRiskLevel(result.risk_level);
    } catch (error: unknown) {
      setAnalysisError(
        error instanceof Error
          ? error.message
          : "Unable to analyse the offer."
      );
    } finally {
      setAnalyzing(false);
    }
  }

  async function saveAnalysis() {
    setSaving(true);
    setSaveMessage("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        throw new Error("Please log in before saving your analysis.");
      }

      const { error } = await supabase
        .from("offer_analyses")
        .insert({
          user_id: user.id,
          company_name: company,
          job_role: role,
          website: website || null,
          job_description: description,
          risk_score: score,
          risk_level: riskLevel,
          warnings,
          recommendations,
        });

      if (error) throw error;

      setSaved(true);
      setSaveMessage("AI analysis saved successfully!");
    } catch (error: unknown) {
      setSaveMessage(
        "Save failed: " +
          (error instanceof Error ? error.message : "Unknown error")
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="max-w-3xl mx-auto">

        {/* Navigation */}
        <div className="flex flex-wrap justify-between items-center gap-3">
          <a href="/" className="text-indigo-600 font-semibold">
            ← Home
          </a>

          <div className="flex flex-wrap gap-3">
            <a
              href="/dashboard"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg"
            >
              Dashboard
            </a>

            <a
              href="/history"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg"
            >
              History
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="text-center mt-10 mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
            Job Offer Analysis
          </h1>
          <p className="text-slate-500 mt-4">
            Check your job or internship offer using Gemini AI.
          </p>
        </div>

        <form
          onSubmit={analyzeOffer}
          className="bg-white p-7 md:p-10 rounded-2xl shadow-lg border space-y-6"
        >
          <div>
            <label className="font-semibold block mb-2">
              Company Name *
            </label>
            <input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter company name"
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Job Role *
            </label>
            <input
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Software Developer Intern"
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Company Website
            </label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://example.com"
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Job Description / Offer Details *
            </label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Paste your job offer details here..."
              rows={7}
              className="w-full border rounded-xl p-3"
            />
          </div>

          <button
            type="submit"
            disabled={analyzing}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold py-4 rounded-xl"
          >
            {analyzing
              ? "Gemini AI is analysing..."
              : "Analyse My Offer →"}
          </button>
        </form>

        {analysisError && (
          <p className="mt-6 rounded-lg bg-red-100 p-4 text-red-700 break-words">
            {analysisError}
          </p>
        )}

        {warnings !== null && (
          <section className="mt-8 bg-white border rounded-2xl p-7 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900">
              AI Analysis Result
            </h2>

            <p className="mt-4 text-slate-600">
              Company: {company}
            </p>
            <p className="text-slate-600">
              Role: {role}
            </p>

            <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50 p-6">
              <h3 className="text-xl font-bold text-indigo-900">
                Company Verification Report
              </h3>

              <p className="mt-3 font-semibold text-red-700">
                {companyVerification?.status ||
                  "NOT INDEPENDENTLY VERIFIED"}
              </p>

              <p className="mt-2 text-sm text-slate-700">
                {companyVerification?.message ||
                  "Independent company verification has not been performed."}
              </p>

              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <p>
                  <strong>Website:</strong>{" "}
                  {companyVerification?.website_provided
                    ? "Provided"
                    : "Not provided"}
                </p>

                <p>
                  <strong>Website format:</strong>{" "}
                  {companyVerification?.website_format_valid === null ||
                  companyVerification?.website_format_valid === undefined
                    ? "Not checked"
                    : companyVerification.website_format_valid
                    ? "Valid URL format"
                    : "Invalid URL format"}
                </p>

                {companyVerification?.website_domain && (
                  <p>
                    <strong>Website domain:</strong>{" "}
                    {companyVerification.website_domain}
                  </p>
                )}
              </div>

              <h4 className="mt-5 font-bold text-indigo-900">
                Company Observations
              </h4>

              {companyObservations.length > 0 ? (
                <ul className="mt-2 list-disc pl-5 text-slate-700 space-y-2">
                  {companyObservations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-slate-600">
                  No company observations were returned.
                </p>
              )}

              <p className="mt-5 text-xs text-slate-500">
                This report reviews the information supplied and checks
                website URL format only. It does not independently verify
                company registration, website ownership, or recruiter identity.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-6 border">
              <p className="font-semibold text-slate-700">
                AI Risk Score
              </p>

              <p className="text-4xl font-bold text-indigo-600 mt-2">
                {score}/100
              </p>

              <div className="w-full bg-slate-200 rounded-full h-3 mt-4">
                <div
                  className="bg-indigo-600 h-3 rounded-full"
                  style={{ width: `${score}%` }}
                />
              </div>

              <p
                className={`font-bold mt-4 ${
                  riskLevel === "HIGH RISK"
                    ? "text-red-600"
                    : riskLevel === "MEDIUM RISK"
                    ? "text-amber-600"
                    : "text-green-600"
                }`}
              >
                Risk Level: {riskLevel}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-lg mb-3">
                AI Explanation
              </h3>
              <p className="bg-blue-50 text-blue-900 p-4 rounded-lg">
                {explanation}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-lg mb-3">
                Detected Warning Signs
              </h3>

              {warnings.length > 0 ? (
                <ul className="space-y-3">
                  {warnings.map((warning, index) => (
                    <li
                      key={index}
                      className="bg-red-50 text-red-700 p-3 rounded-lg"
                    >
                      ⚠ {warning}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bg-green-50 text-green-700 p-4 rounded-lg">
                  No major warning signs were identified by the AI.
                </p>
              )}
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
              <h3 className="font-bold text-lg text-blue-900 mb-4">
                Safety Recommendations
              </h3>

              <ul className="space-y-3 text-blue-900">
                {recommendations.map((item, index) => (
                  <li key={index}>
                    {index + 1}. {item}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={saveAnalysis}
              disabled={saving || saved}
              className="w-full mt-6 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold py-4 rounded-xl"
            >
              {saving
                ? "Saving..."
                : saved
                ? "Analysis Saved ✓"
                : "Save Analysis"}
            </button>

            {saveMessage && (
              <p className="text-center mt-4 text-sm font-medium text-blue-700 break-words">
                {saveMessage}
              </p>
            )}

            <p className="text-xs text-slate-500 mt-6">
              AI-generated screening is not proof that an offer is genuine
              or fraudulent. Verify the company and offer independently.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
