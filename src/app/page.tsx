
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">

      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 bg-white border-b">
        <h1 className="text-2xl font-bold text-indigo-600">
          OfferLens AI
        </h1>

        <div className="hidden md:flex gap-8 items-center text-sm font-medium">
          <a href="#" className="hover:text-indigo-600">Home</a>
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
        </div>

        <div className="flex gap-3">
          <a href="/login" className="hidden sm:block px-5 py-2 text-indigo-600 font-semibold">
            Login
          </a>
          <a href="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-lg">
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-24 md:py-32 text-center">

        <div className="inline-block bg-indigo-50 text-indigo-700 px-5 py-2 rounded-full text-sm font-semibold mb-7">
          ✨ AI POWERED JOB SAFETY PLATFORM
        </div>

        <h2 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto leading-tight">
          Don't Trust Every Offer.
          <span className="text-indigo-600"> Verify It With AI.</span>
        </h2>

        <p className="text-slate-500 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
          Your career deserves protection. Analyse job and internship
          offers, identify suspicious activities and make smarter
          career decisions with OfferLens AI.
        </p>

        <div className="flex justify-center gap-4 mt-9 flex-wrap">
          <a href="/login" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700">
            Analyse Your Offer →
          </a>

          <a href="#features" className="border border-slate-300 bg-white px-8 py-4 rounded-xl font-semibold hover:bg-slate-50">
            Explore Features
          </a>
        </div>

        <p className="text-slate-400 text-sm mt-6">
          Smart analysis • Safer opportunities • Better decisions
        </p>
      </section>

      {/* Dashboard Preview */}
      <section id="about" className="px-6 md:px-16 pb-20">
        <div className="max-w-5xl mx-auto bg-white border border-slate-200 shadow-xl rounded-2xl p-6 md:p-10">

          <div className="flex justify-between items-center border-b pb-5 mb-7">
            <div>
              <h3 className="text-xl font-bold">Offer Analysis Dashboard</h3>
              <p className="text-sm text-slate-400 mt-1">
                Sample analysis preview
              </p>
            </div>
            <span className="bg-indigo-50 text-indigo-600 px-3 py-2 rounded-lg text-sm">
              AI Preview
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-slate-50 p-6 rounded-xl">
              <p className="text-slate-500 text-sm">Company</p>
              <h4 className="font-bold text-lg mt-2">ABC Technologies</h4>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl">
              <p className="text-slate-500 text-sm">Offer Type</p>
              <h4 className="font-bold text-lg mt-2">Software Internship</h4>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl">
              <p className="text-slate-500 text-sm">Analysis Status</p>
              <h4 className="font-bold text-lg mt-2 text-indigo-600">
                Awaiting Analysis
              </h4>
            </div>
          </div>

          <div className="mt-7 p-6 bg-indigo-50 rounded-xl">
            <h4 className="font-bold text-indigo-900">
              Your career. Your safety. Your decision.
            </h4>
            <p className="text-indigo-700 text-sm mt-2">
              OfferLens AI helps you understand potential warning signs
              before accepting an opportunity.
            </p>
          </div>

        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-20 px-6 md:px-16">

        <div className="text-center mb-14">
          <p className="text-indigo-600 font-semibold">OUR FEATURES</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Your Protection Starts Here
          </h2>
          <p className="text-slate-500 mt-4">
            Tools designed to help you make safer career choices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="p-8 border rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">🤖</div>
            <h3 className="font-bold text-xl mb-3">AI Analysis</h3>
            <p className="text-slate-500 leading-relaxed">
              Analyse job descriptions and offer details using AI.
            </p>
          </div>

          <div className="p-8 border rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">🛡️</div>
            <h3 className="font-bold text-xl mb-3">Risk Detection</h3>
            <p className="text-slate-500 leading-relaxed">
              Identify suspicious patterns, red flags and potential scams.
            </p>
          </div>

          <div className="p-8 border rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">📊</div>
            <h3 className="font-bold text-xl mb-3">Smart Reports</h3>
            <p className="text-slate-500 leading-relaxed">
              Understand risk indicators and receive useful recommendations.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section id="analyze" className="px-6 py-20 text-center bg-indigo-600 text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Make Your Next Career Move Safely.
        </h2>
        <p className="mt-5 text-indigo-100">
          Start building awareness before accepting your next offer.
        </p>
        <a href="/login" className="inline-block mt-7 bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50">
          Login to Get Started →
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white text-center py-8">
        <h3 className="text-xl font-bold">OfferLens AI</h3>
        <p className="text-slate-400 text-sm mt-3">
          Empowering students. Protecting careers.
        </p>
        <p className="text-slate-500 text-xs mt-5">
          © 2026 OfferLens AI. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
