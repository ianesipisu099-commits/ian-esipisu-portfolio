
const metrics = [
  { value: "10", label: "Retail companies analysed" },
  { value: "7", label: "Fiscal years · FY2019–FY2025" },
  { value: "70", label: "Company-year observations" },
  { value: "5", label: "Power BI report pages" },
];

const findings = [
  {
    number: "01",
    title: "Lease obligations materially change leverage comparisons",
    description:
      "Including lease obligations increases leverage measures across the retailer group. Lease-adjusted leverage adds approximately 0.9x on average, making it important to distinguish conventional debt from lease-inclusive obligations.",
  },
  {
    number: "02",
    title: "Liquidity and leverage risk were not uniform across retailers",
    description:
      "The analysis identified Kroger as the retailer in the FY2025 comparison that fell into the defined liquidity and leverage danger zone, with a current ratio below 1 and leverage above 2.5x.",
  },
  {
    number: "03",
    title: "Retailers displayed different profitability profiles",
    description:
      "Gross margin, operating margin, net margin and return on invested capital provided different perspectives on financial performance, illustrating why profitability cannot be evaluated using a single ratio.",
  },
  {
    number: "04",
    title: "Cash flow performance varied across the group",
    description:
      "Home Depot averaged approximately 10% free cash flow margin, compared with roughly 2–3% for Walmart, Costco and Kroger across the analysis, highlighting differences in cash generation.",
  },
  {
    number: "05",
    title: "Individual fiscal years revealed significant cash flow pressure",
    description:
      "Target recorded negative free cash flow margin of approximately -1.38% in FY2022. The analysis also identified FY2020 as a strong cash-flow period across the retailer group.",
  },
];

const dashboardPages = [
  {
    title: "Executive Summary",
    description:
      "A high-level view of revenue, net profit margin and financial performance across the selected retailer and fiscal year, with a historical trend comparison.",
    image: "/images/projects/retail-financial-health-preview.png",
  },
  {
    title: "Profitability",
    description:
      "Compares gross margin, operating margin, net margin and return on invested capital to evaluate the different layers of profitability.",
    image: "/images/projects/retail-financial-health/02_profitability.png",
  },
  {
    title: "Liquidity & Leverage",
    description:
      "Evaluates current and quick ratios, debt-related measures and lease-adjusted leverage to compare balance-sheet risk.",
    image: "/images/projects/retail-financial-health/03_liquidity_leverage.png",
  },
  {
    title: "Cash Flow",
    description:
      "Examines cash generation, free cash flow, free cash flow margin and differences in cash-flow performance across companies and fiscal years.",
    image: "/images/projects/retail-financial-health/04_cash_flow.png",
  },
  {
    title: "Company Profile",
    description:
      "A company-level drill-through page consolidating financial metrics for a selected retailer and fiscal year.",
    image: "/images/projects/retail-financial-health/05_company_profile.png",
  },
];

const techniques = [
  "Python",
  "SEC EDGAR Data",
  "PostgreSQL",
  "SQL",
  "Excel",
  "Power BI",
  "DAX",
  "Financial Ratios",
  "Data Validation",
  "ETL",
  "Financial Analysis",
  "Data Visualization",
];

export default function RetailFinancialHealthAnalysis() {
  return (
    <main className="min-h-screen bg-[#080b10] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="/" className="text-xl font-bold tracking-tight">
            IME<span className="text-cyan-400">.</span>
          </a>

          <a
            href="/#projects"
            className="text-sm text-gray-400 transition hover:text-cyan-400"
          >
            ← Back to Projects
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Python · SQL · Power BI · Financial Analysis
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Retail Financial Health
            <span className="block text-cyan-400">Analysis</span>
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            A multi-company financial analysis of 10 publicly listed US retailers
            using seven years of financial data. The project combines SEC filing
            data extraction, Python, PostgreSQL, Excel validation and Power BI to
            investigate profitability, liquidity, leverage and cash flow.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {techniques.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://github.com/ianesipisu099-commits/retail-financial-health-analysis"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#080b10] transition hover:bg-cyan-300"
            >
              View GitHub Repository ↗
            </a>

            <a
              href="https://raw.githubusercontent.com/ianesipisu099-commits/retail-financial-health-analysis/main/powerbi/retail_financial_health.pbix"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Download Power BI Report ↓
            </a>

            <a
              href="/#projects"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Explore Other Projects
            </a>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-y border-white/10 bg-[#0b0f15]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-gray-500">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Overview */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Project Overview
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Evaluating financial health across the retail industry
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-8 text-gray-400 md:text-base">
          <p>
            Revenue and earnings alone do not provide a complete picture of a
            retailer&apos;s financial condition. Profitability, short-term
            liquidity, debt obligations and cash generation can reveal different
            strengths and weaknesses in a company&apos;s financial performance.
          </p>

          <p>
            This project examines 10 publicly listed US retailers over fiscal
            years 2019–2025. Financial data was sourced from SEC filings and
            processed through a structured analytical workflow involving Python
            extraction, PostgreSQL transformation and ratio calculations,
            validation in Excel, and reporting in Power BI.
          </p>

          <p>
            The objective was to create a consistent comparative framework for
            assessing financial performance and identifying areas that warrant
            further investigation.
          </p>
        </div>
      </section>

      {/* Analytical Approach */}
      <section className="border-y border-white/10 bg-[#0b0f15]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Analytical Workflow
          </p>

          <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
            From financial filings to analytical reporting
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Data extraction",
                description:
                  "Retrieved financial statement data from SEC company filings and used Python to automate the data collection process.",
              },
              {
                number: "02",
                title: "Transformation and validation",
                description:
                  "Structured financial data in PostgreSQL, cleaned and standardized reporting fields, calculated financial ratios and independently checked results in Excel.",
              },
              {
                number: "03",
                title: "Analysis and visualization",
                description:
                  "Developed a five-page Power BI report covering executive performance, profitability, liquidity and leverage, cash flow, and company-level financial profiles.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#080b10] p-7"
              >
                <p className="text-sm font-semibold text-cyan-400">
                  {step.number}
                </p>

                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Findings */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Key Findings
        </p>

        <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
          What the financial analysis revealed
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {findings.map((finding) => (
            <div
              key={finding.number}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:border-cyan-400/40"
            >
              <p className="text-sm font-semibold text-cyan-400">
                {finding.number}
              </p>

              <h3 className="mt-4 text-xl font-semibold">{finding.title}</h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {finding.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Pages */}
      <section className="border-y border-white/10 bg-[#0b0f15]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Power BI Dashboard
          </p>

          <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
            Five views of retail financial performance
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
            The report is organized into five pages, allowing users to move from
            an executive overview to detailed financial analysis and individual
            company profiles.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {dashboardPages.map((page) => (
              <div
                key={page.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#080b10]"
              >
                <div className="flex min-h-[260px] items-center justify-center bg-[#0d121a] p-4">
                  <img
                    src={page.image}
                    alt={`${page.title} dashboard`}
                    className="max-h-[460px] w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold">{page.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {page.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://raw.githubusercontent.com/ianesipisu099-commits/retail-financial-health-analysis/main/powerbi/retail_financial_health.pbix"
              className="rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#080b10] transition hover:bg-cyan-300"
            >
              Download Interactive Power BI Report ↓
            </a>

            <a
              href="https://github.com/ianesipisu099-commits/retail-financial-health-analysis"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              View Project Files on GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* Technical Implementation */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Technical Implementation
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Tools and analytical techniques
          </h2>
        </div>

        <div>
          <ul className="space-y-4 text-sm leading-7 text-gray-400">
            <li>
              <span className="font-semibold text-white">Python:</span>{" "}
              automated SEC financial data retrieval and extraction.
            </li>

            <li>
              <span className="font-semibold text-white">PostgreSQL:</span>{" "}
              organized financial data, developed analytical views, standardized
              data and calculated financial ratios.
            </li>

            <li>
              <span className="font-semibold text-white">Financial analysis:</span>{" "}
              assessed gross, operating and net margins, ROIC, current and quick
              ratios, leverage, cash flow and free cash flow margin.
            </li>

            <li>
              <span className="font-semibold text-white">Excel:</span>{" "}
              independently reviewed calculations and cross-checked selected
              analytical outputs.
            </li>

            <li>
              <span className="font-semibold text-white">Power BI:</span>{" "}
              developed interactive reporting pages, company and fiscal-year
              filtering, comparative visuals and company-level drill-through.
            </li>
          </ul>
        </div>
      </section>

      {/* Business Implications */}
      <section className="border-y border-white/10 bg-[#0b0f15]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Business Implications
          </p>

          <h2 className="text-2xl font-bold tracking-tight">
            Translating financial metrics into decisions
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-white">
                Assess profitability holistically
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Evaluate multiple margin levels and return measures together to
                understand how efficiently a retailer converts sales and capital
                into earnings.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Monitor liquidity and obligations
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Compare liquidity measures and distinguish conventional debt from
                lease-inclusive obligations when evaluating balance-sheet risk.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Prioritize cash generation
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">
                Review free cash flow and cash-flow margins over time to identify
                periods of pressure, differences between companies and potential
                areas requiring further analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scope and Limitations */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Scope and Limitations
        </p>

        <h2 className="text-2xl font-bold tracking-tight">
          Understanding the analytical context
        </h2>

        <p className="mt-6 max-w-4xl text-sm leading-8 text-gray-400">
          The analysis covers 10 selected US-listed retailers over fiscal years
          2019–2025, representing 70 company-year observations. Financial
          statements differ across companies in their reporting structures,
          fiscal-year calendars, accounting classifications and disclosures.
          Financial tags and extraction logic therefore require validation and
          interpretation. Ratio comparisons should be considered in the context
          of each retailer&apos;s business model and reporting practices. The
          project is a historical comparative analysis and is not a forecast,
          investment recommendation or substitute for a detailed review of
          individual filings.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-10 md:flex-row md:items-center">
          <p className="text-sm text-gray-500">
            Retail Financial Health Analysis
          </p>

          <a
            href="https://github.com/ianesipisu099-commits/retail-financial-health-analysis"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
          >
            Explore the financial analysis project on GitHub ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
