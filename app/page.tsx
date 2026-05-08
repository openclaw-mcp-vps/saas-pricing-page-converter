export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          A/B Testing for Pricing Pages
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Stop Guessing.<br />
          <span className="text-[#58a6ff]">Start Converting.</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Generate multiple pricing page variants using proven psychological triggers and anchoring strategies. Track which one converts best — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-[#58a6ff]/20"
        >
          Start for $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to explore. Cancel anytime.</p>
      </section>

      {/* Pricing Card */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-[#58a6ff]/20">
            Most Popular
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Growth Plan</h2>
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-5xl font-extrabold text-white">$19</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited pricing page variants",
              "5 psychological anchoring strategies",
              "Built-in conversion tracking",
              "One-click A/B test setup",
              "Export to HTML / React",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold text-lg leading-none">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-6 py-3 rounded-xl transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the A/B testing work?",
              a: "You input your current pricing and goals. The tool generates multiple variants using proven psychological frameworks — decoy pricing, anchoring, scarcity — and embeds lightweight analytics to track which variant drives the most conversions."
            },
            {
              q: "Do I need to know how to code?",
              a: "No. The tool generates ready-to-use HTML and React components. You can copy-paste them into your site or deploy them directly. Zero coding required."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes, absolutely. You can cancel at any time from your billing dashboard. You'll retain access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
