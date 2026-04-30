export default function Home() {
  return (
    <main className="min-h-screen bg-[#05060A] text-white">
      {/* HERO */}
      <section className="px-6 py-20 md:px-12 lg:px-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-orange-400">
              AI Retention Infrastructure
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Stop Community Churn
              <span className="block text-orange-500">
                Before Members Leave
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-400">
              ChurnOp helps Discord, Whop, and membership businesses detect
              churn signals before members cancel. Monitor risk, revenue, and
              behavioral activity in one AI-powered dashboard.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://app.churnop.com"
                className="rounded-xl bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
              >
                Launch App
              </a>

              <a
                href="#features"
                className="rounded-xl border border-zinc-700 px-8 py-4 font-semibold hover:border-orange-500"
              >
                Learn More
              </a>
            </div>

            <div className="mt-10 flex gap-8 text-sm text-zinc-500">
              <span>Discord Native</span>
              <span>Whop Ready</span>
              <span>AI Powered</span>
            </div>
          </div>

          {/* Product Mockup */}
          <div className="rounded-3xl border border-[#1A1D29] bg-[#0B0D14] p-6 shadow-2xl">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Metric title="Churn Rate" value="12.4%" color="text-red-400" />
                <Metric title="High Risk" value="38" color="text-orange-400" />
                <Metric title="MRR Saved" value="$4,280" color="text-green-400" />
              </div>

              <div className="rounded-xl bg-[#121622] p-6">
                <p className="mb-4 text-sm text-zinc-400">AI Risk Feed</p>

                <div className="space-y-3">
                  {[
                    "user_142 flagged as churn risk",
                    "Payment failure detected",
                    "Engagement dropped 64%",
                    "AI recommends outreach campaign",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-[#1A1D29] bg-[#0D1018] px-4 py-3 text-sm text-zinc-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section id="features" className="px-6 py-20 md:px-12 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            ["Churn Detection", "AI flags at-risk members before cancellation."],
            ["Discord Monitoring", "Track inactivity and engagement decline."],
            ["Whop Revenue Sync", "Monitor memberships, MRR, and failed payments."],
            ["Risk Scoring", "Dynamic churn probability per member."],
            ["Retention AI", "Smart recovery recommendations and actions."],
            ["Event Feed", "Unified payment, churn, and engagement timeline."],
          ].map(([title, desc]) => (
            <Card key={title} title={title} desc={desc} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-20 md:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold">
            Built For Membership Operators
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              "Connect Discord / Whop",
              "AI Analyzes Member Behavior",
              "Recover Users Before Churn",
            ].map((step, i) => (
              <div
                key={step}
                className="rounded-2xl border border-[#1A1D29] bg-[#0B0D14] p-8"
              >
                <p className="text-sm text-orange-400">STEP {i + 1}</p>
                <h3 className="mt-3 text-2xl font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 md:px-12 lg:px-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#1A1D29] bg-[#0B0D14] p-12 text-center">
          <h2 className="text-4xl font-bold">
            Retention Is The New Growth Channel
          </h2>

          <p className="mt-4 text-zinc-400">
            Track churn before it impacts revenue. Keep members longer.
          </p>

          <a
            href="https://app.churnop.com"
            className="mt-8 inline-block rounded-xl bg-orange-500 px-8 py-4 font-semibold text-black transition hover:bg-orange-400"
          >
            Open ChurnOp App
          </a>
        </div>
      </section>
    </main>
  );
}

function Metric({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-xl bg-[#121622] p-4">
      <p className="text-xs text-zinc-500">{title}</p>
      <p className={`mt-2 text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function Card({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-[#1A1D29] bg-[#0B0D14] p-6">
      <h3 className="text-xl font-semibold text-orange-400">{title}</h3>
      <p className="mt-3 text-zinc-400">{desc}</p>
    </div>
  );
}
