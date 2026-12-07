import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { constructMetadata } from "@/lib/seo";
import { ShieldCheck, CheckCircle2, ChevronRight, Home } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await constructMetadata("Cancellation and Refund Policy");
  if (meta && (meta.title || meta.description || meta.keywords)) {
    return meta;
  }

  return {
    title: "Cancellation and Refund Policy | Saiyoojyam Ladies Hostels",
    description:
      "Official cancellation, notice period, admission fee, and security deposit refund policy for residents and parents at Saiyoojyam Ladies Hostels, Kakkanad.",
    keywords:
      "cancellation and refund policy, hostel refund rules, caution deposit refund, saiyoojyam ladies hostel",
  };
}

interface PolicyPayload {
  title: string;
  raw_desc: string;
  description: string;
}

interface PolicySection {
  index: number;
  title: string;
  bullets: string[];
}

interface ParsedPolicy {
  intro: string;
  sections: PolicySection[];
  closing: string;
}

const FALLBACK_HTML = `<p>To ensure transparency and avoid misunderstandings, all residents and parents are requested to read and understand the following cancellation and refund terms before confirming admission.</p>
<h3>1. Admission / Registration Fee</h3>
<ul>
<li>An admission fee of ₹1,000 is payable at the time of admission.</li>
<li>The admission/registration fee is strictly non-refundable and non-transferable.</li>
<li>Once admission is confirmed, cancellation of the booking will not qualify for a refund of the admission fee.</li>
</ul>
<h3>2. Booking Cancellation Before Joining</h3>
<ul>
<li>Cancellation requests must be submitted in writing to the hostel office.</li>
<li>Cancellation 15 days or more before the joining date: 100% of the advance room rent will be refunded.</li>
<li>Cancellation 7–14 days before the joining date: 50% of the advance room rent will be refunded.</li>
<li>Cancellation less than 7 days before the joining date: No refund of the advance room rent.</li>
<li>The admission fee remains non-refundable in all cases.</li>
</ul>
<h3>3. Cancellation After Joining</h3>
<ul>
<li>Residents must provide a minimum of 30 days' written notice before vacating the hostel.</li>
<li>Rent paid for the current month is non-refundable.</li>
<li>No refund will be provided for unused days if a resident vacates without completing the required notice period.</li>
<li>Any outstanding rent or other dues must be cleared before vacating.</li>
</ul>
<h3>4. Security Deposit Refund</h3>
<ul>
<li>The security deposit (CD) is refundable, subject to clearance of all outstanding dues.</li>
<li>Any charges for damages, lost keys, unpaid bills or other legitimate deductions will be adjusted against the deposit.</li>
<li>The remaining balance will be refunded within 15 working days after completing the vacating formalities.</li>
<li>The security deposit cannot be adjusted against monthly rent without prior management approval.</li>
</ul>
<h3>5. Temporary Absence</h3>
<ul>
<li>No refund or rent adjustment will be provided for temporary absence due to holidays, personal travel, examinations or other reasons.</li>
</ul>
<h3>6. Hostel-Initiated Cancellation</h3>
<ul>
<li>If the hostel management is unable to provide the confirmed accommodation, the applicable unused advance rent will be refunded.</li>
<li>Any refund will be processed after verification by the management.</li>
</ul>
<h3>7. Refund Processing</h3>
<ul>
<li>All cancellation and refund requests must be submitted to the hostel office.</li>
<li>Approved refunds will be transferred to the resident's registered bank account.</li>
<li>Refund processing may take up to 15 working days after approval and completion of clearance formalities.</li>
</ul>
<h3>8. Management's Decision</h3>
<ul>
<li>All refund requests will be reviewed according to the above policy.</li>
<li>Any exceptional circumstances will be considered by the management in accordance with applicable laws.</li>
</ul>
<p>By confirming admission, residents and parents acknowledge and agree to the above cancellation and refund policy.</p>`;

async function getPolicyData(): Promise<PolicyPayload> {
  const rawApiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost/saiyoojyam";
  const baseUrl = rawApiUrl.replace(/\/+$/, "");

  try {
    const res = await fetch(
      `${baseUrl}/api/cms?page=${encodeURIComponent("Cancellation and Refund Policy")}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const json = await res.json();
      const item = Array.isArray(json?.data) ? json.data[0] : json?.data;
      if (item && (item.raw_desc || item.description)) {
        return {
          title: item.title || "Cancellation and Refund Policy",
          raw_desc: item.raw_desc || item.description || "",
          description: item.description || "",
        };
      }
    }
  } catch (err) {
    console.warn("Could not fetch Cancellation and Refund Policy from CMS API:", err);
  }

  return {
    title: "Cancellation and Refund Policy",
    raw_desc: FALLBACK_HTML,
    description: "",
  };
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePolicyHtml(rawHtml: string): ParsedPolicy {
  const sections: PolicySection[] = [];
  const sectionRegex =
    /<h[23][^>]*>\s*(\d+)[\.\)]\s*([\s\S]*?)<\/h[23]>\s*<ul[^>]*>([\s\S]*?)<\/ul>/gi;

  let firstMatchIndex = -1;
  let lastMatchEnd = 0;
  let match: RegExpExecArray | null;

  while ((match = sectionRegex.exec(rawHtml)) !== null) {
    if (firstMatchIndex === -1) {
      firstMatchIndex = match.index;
    }
    lastMatchEnd = match.index + match[0].length;

    const index = parseInt(match[1], 10);
    const title = stripTags(match[2]);
    const ulBody = match[3];

    const bullets: string[] = [];
    const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    let liMatch: RegExpExecArray | null;
    while ((liMatch = liRegex.exec(ulBody)) !== null) {
      const text = stripTags(liMatch[1]);
      if (text) bullets.push(text);
    }

    if (title || bullets.length > 0) {
      sections.push({ index, title, bullets });
    }
  }

  const intro =
    firstMatchIndex > 0 ? stripTags(rawHtml.slice(0, firstMatchIndex)) : "";
  const closing =
    lastMatchEnd > 0 && lastMatchEnd < rawHtml.length
      ? stripTags(rawHtml.slice(lastMatchEnd))
      : "";

  return { intro, sections, closing };
}

export default async function CancellationPolicyPage() {
  const policy = await getPolicyData();
  const parsed = parsePolicyHtml(policy.raw_desc || "");

  return (
    <div className="min-h-screen bg-gray-50/70 font-sans text-gray-900 antialiased flex flex-col justify-between overflow-x-hidden">
      {/* Global Header */}
      <Header />

      <main className="w-full flex-grow pt-0 pb-16">
        {/* Photographic Hero Banner */}
        <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-end justify-start overflow-hidden bg-gray-950 text-white">
          <Image
            src="/home-hero/h1.png"
            alt="Saiyoojyam Ladies Hostels Cancellation and Refund Policy"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />

          {/* Decorative Warm Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF561C]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto w-full px-4 sm:px-6 pb-14 sm:pb-16 pt-28 text-left flex flex-col items-start justify-end gap-3 sm:gap-4">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-300 font-medium"
            >
              <Link
                href="/"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[#FF561C] font-semibold">
                Cancellation &amp; Refund Policy
              </span>
            </nav>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF561C]/20 border border-[#FF561C]/40 text-[#ffd7a8] text-xs sm:text-sm font-medium tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#FF561C]" />
              <span>Admission, Notice &amp; Deposit Guidelines</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white font-semibold leading-[1.15] max-w-4xl tracking-tight">
              Cancellation &amp;{" "}
              <span className="relative inline-block mt-0.5">
                <span className="courgette-regular text-orange-200 font-normal tracking-wide text-[0.95em]">
                  Refund Policy
                </span>
                <svg
                  className="absolute left-0 -bottom-1.5 sm:-bottom-2 w-full h-2.5 sm:h-3.5 overflow-visible pointer-events-none"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 9.5 C 25 2.5, 75 2, 98 8 C 80 11.5, 45 11, 28 9"
                    stroke="#ffd7a8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength="100"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-gray-200 max-w-2xl font-normal leading-relaxed">
              Clear and transparent guidelines on admission fees, booking cancellations, notice period, and security deposit refunds.
            </p>

            {parsed.sections.length > 0 && (
              <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-orange-200 text-xs font-semibold px-3 py-1 rounded-md mt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF561C]" />
                <span>{parsed.sections.length} Policy Clauses</span>
              </div>
            )}
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 relative z-20">
          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-10 border border-gray-200/80 space-y-8">
            {/* Header intro */}
            <div className="border-b border-gray-100 pb-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-lg sm:text-2xl font-bold font-heading text-gray-950">
                  {policy.title}
                </h2>
                {parsed.intro && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl">
                    {parsed.intro}
                  </p>
                )}
              </div>
              <span className="self-start px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200 flex items-center gap-1.5 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Official Policy</span>
              </span>
            </div>

            {/* Structured Policy Sections */}
            {parsed.sections.length > 0 ? (
              <div className="space-y-4 sm:space-y-5">
                {parsed.sections.map((section) => (
                  <div
                    key={section.index}
                    className="p-4 sm:p-6 rounded-xl bg-gray-50/80 hover:bg-orange-50/40 border border-gray-200/90 hover:border-orange-300 transition-all shadow-2xs"
                  >
                    <div className="flex items-center gap-3.5 mb-3">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-orange-500 to-[#FF561C] text-white font-black text-xs sm:text-sm flex items-center justify-center shrink-0 shadow-xs">
                        {section.index}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold font-heading text-gray-950 leading-snug">
                        {section.title}
                      </h3>
                    </div>

                    {section.bullets.length > 0 && (
                      <ul className="space-y-2 pl-1 sm:pl-11">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={`${section.index}-${bIdx}`}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-800 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF561C] mt-2 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="prose prose-orange max-w-none text-gray-800 text-sm sm:text-base leading-relaxed space-y-3 bg-gray-50/60 p-5 rounded-xl border border-gray-200 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:font-heading [&>h3]:text-gray-950 [&>h3]:mt-5 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1.5"
                dangerouslySetInnerHTML={{ __html: policy.raw_desc }}
              />
            )}

            {/* Closing Acknowledgement Note */}
            {parsed.closing && (
              <div className="p-4 sm:p-5 rounded-xl bg-[#fff4ee] border border-orange-200/80 text-xs sm:text-sm text-gray-900 font-medium leading-relaxed flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FF561C] shrink-0 mt-0.5" />
                <p>{parsed.closing}</p>
              </div>
            )}

            {/* Footer Actions */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-500 gap-3">
              <Link
                href="/terms"
                className="text-gray-700 hover:text-[#FF561C] font-semibold flex items-center gap-1 transition-colors"
              >
                <span>View Terms &amp; Conditions</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about-us#office-contact-heading"
                className="text-[#FF561C] hover:underline font-bold flex items-center gap-1"
              >
                <span>Contact Hostel Office</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
