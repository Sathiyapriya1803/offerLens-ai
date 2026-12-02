
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { company, role, website, description } =
      await request.json();

    if (!company || !role || !description) {
      return NextResponse.json(
        {
          error: "Company, role and job description are required.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const prompt = `
You are an expert job offer safety analyst.

Carefully analyze the following job offer.

Company: ${company}
Role: ${role}
Website: ${website || "Not provided"}
Job Description: ${description}

Check for:
- Registration fees or upfront payments
- Security deposits or training fees
- Fake job guarantees
- No interview requirements
- Suspicious WhatsApp-only communication
- Unrealistic salary promises
- Missing company information
- Pressure tactics

Return ONLY valid JSON in this format:

{
  "warnings": ["warning 1", "warning 2"],
  "recommendations": ["recommendation 1", "recommendation 2"],
  "risk_score": 75,
  "risk_level": "HIGH RISK",
  "explanation": "Short explanation of the result"
}

Risk score must be between 0 and 100.

Risk levels:
0-30 = LOW RISK
31-60 = MEDIUM RISK
61-100 = HIGH RISK

The risk level must match the risk score.

Never claim an offer is genuine simply because no warning signs are found.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            result.error?.message ||
            "Gemini API request failed.",
        },
        { status: response.status }
      );
    }

    const aiText =
      result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      throw new Error("Gemini returned an empty response.");
    }

    const analysis = JSON.parse(aiText);

    if (
      !Array.isArray(analysis.warnings) ||
      !Array.isArray(analysis.recommendations) ||
      typeof analysis.risk_score !== "number" ||
      !["LOW RISK", "MEDIUM RISK", "HIGH RISK"].includes(
        analysis.risk_level
      ) ||
      typeof analysis.explanation !== "string"
    ) {
      throw new Error("Invalid AI analysis format.");
    }

    analysis.risk_score = Math.max(
      0,
      Math.min(100, analysis.risk_score)
    );

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("Gemini analysis error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Analysis failed.",
      },
      { status: 500 }
    );
  }
}
