# OfferLens AI – AI-Powered Job Offer Safety Checker

OfferLens AI is an AI-powered web application that helps students and job seekers assess the potential risks associated with job and internship offers.

Users can enter company and job offer details to receive an AI-generated risk assessment, including a risk score, warnings, recommendations, and an explanation.

## Live Demo

https://offer-lens-ai-nine.vercel.app/

## Features

- **AI-Powered Offer Analysis:** Analyzes job and internship offer details using Google Gemini AI.
- **Risk Score:** Provides a risk score and risk level.
- **Warning Detection:** Highlights potentially suspicious signs in an offer.
- **Recommendations:** Provides suggestions to help users evaluate an offer.
- **Company Website Format Check:** Checks the format of the provided website URL.
- **User Authentication:** Supports signup, login, and logout.
- **Analysis History:** Saves and displays previous analyses.
- **Dashboard:** Displays total analyses and risk-level statistics.
- **Delete Analysis:** Allows users to delete saved analysis records.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase |
| Authentication | Supabase Auth |
| AI Integration | Google Gemini API |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## How It Works

1. User logs into the application.
2. User enters job offer details such as company name, job role, website, and offer description.
3. The application sends the details to the backend.
4. Google Gemini AI analyzes the submitted information.
5. The application displays the risk score, warnings, recommendations, and explanation.
6. The user can save the analysis.
7. Saved results can be viewed in the History page and Dashboard.

## Project Structure

```text
offerLens-ai/
├── public/
├── src/
│   ├── app/
│   │   ├── analyze/
│   │   ├── api/
│   │   ├── dashboard/
│   │   ├── history/
│   │   ├── login/
│   │   └── page.tsx
│   └── utils/
│       └── supabase/
├── package.json
└── README.md
```

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Sathiyapriya1803/offerLens-ai.git
```

2. Navigate to the project:

```bash
cd offerLens-ai
```

3. Install dependencies:

```bash
npm install
```

4. Configure the required Supabase and Gemini API environment variables in `.env.local`.

5. Start the development server:

```bash
npm run dev
```

6. Open http://localhost:3000 in your browser.

## Important Disclaimer

OfferLens AI provides AI-generated risk assessments based on the information submitted by users. Its website check validates URL format only; it does not independently verify company registration, recruiter identity, or business legitimacy.

Users should independently verify job offers before sharing personal information or making payments.

## Developer

**Sathiyapriya R**

GitHub: https://github.com/Sathiyapriya1803

## Future Enhancements

- More advanced company verification.
- Additional job scam detection methods.
- Improved analysis accuracy.
- Enhanced user experience and reporting.

---

**OfferLens AI – Helping job seekers make safer career decisions.**
