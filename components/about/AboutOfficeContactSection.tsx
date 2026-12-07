import { MapPin, Globe, Phone, Mail } from "lucide-react";

interface OfficeContactData {
  subtitle: string;
  title: string;
  address: string;
  website: string;
  phone: string;
  email: string;
}

async function getOfficeContactData(): Promise<OfficeContactData | null> {
  const rawApiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost/saiyoojyam";
  const baseUrl = rawApiUrl.replace(/\/+$/, "");

  try {
    const res = await fetch(`${baseUrl}/api/about`, { cache: "no-store" });
    if (!res.ok) return null;

    const json = await res.json();
    const oc = json?.status ? json?.data?.office_contact : null;
    if (!oc) return null;

    const subtitle = oc.subtitle?.trim() || "";
    const title = oc.title?.trim() || "";
    const address = oc.address?.trim() || "";
    const website = oc.website?.trim() || "";
    const phone = oc.phone?.trim() || "";
    const email = oc.email?.trim() || "";

    if (!address && !website && !phone && !email) {
      return null;
    }

    return { subtitle, title, address, website, phone, email };
  } catch (err) {
    console.warn("Could not fetch office contact data from API:", err);
  }

  return null;
}

function normalizeWebsiteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

export async function AboutOfficeContactSection() {
  const data = await getOfficeContactData();
  if (!data) return null;

  const phoneNumbers = data.phone
    ? data.phone
        .split(/[\/,]/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return (
    <section
      aria-labelledby="office-contact-heading"
      className="w-full py-14 sm:py-20 bg-[#fffaf8]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {(data.subtitle || data.title) && (
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            {data.subtitle && (
              <span className="text-xs sm:text-sm font-bold text-[#FF561C] uppercase tracking-wider">
                {data.subtitle}
              </span>
            )}
            {data.title && (
              <h2
                id="office-contact-heading"
                className="text-3xl sm:text-5xl font-bold font-heading text-gray-950 mt-2 leading-tight"
              >
                {data.title}
              </h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {data.address && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 flex items-start gap-4 sm:gap-5 shadow-sm border border-gray-100 hover:border-[#FF561C]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#fff4ee] border border-orange-200/70 text-[#FF561C] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF561C] block">
                  Address
                </span>
                <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-medium">
                  {data.address}
                </p>
              </div>
            </div>
          )}

          {phoneNumbers.length > 0 && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 flex items-start gap-4 sm:gap-5 shadow-sm border border-gray-100 hover:border-[#FF561C]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#fff4ee] border border-orange-200/70 text-[#FF561C] flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF561C] block">
                  Phone
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base sm:text-lg text-gray-900 font-semibold font-heading">
                  {phoneNumbers.map((num, idx) => (
                    <span key={num} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:${num.replace(/[^\d+]/g, "")}`}
                        className="hover:text-[#FF561C] transition-colors"
                      >
                        {num}
                      </a>
                      {idx < phoneNumbers.length - 1 && (
                        <span className="text-gray-300">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {data.email && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 flex items-start gap-4 sm:gap-5 shadow-sm border border-gray-100 hover:border-[#FF561C]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#fff4ee] border border-orange-200/70 text-[#FF561C] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="space-y-1.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF561C] block">
                  Email
                </span>
                <a
                  href={`mailto:${data.email}`}
                  className="text-base sm:text-lg text-gray-900 font-semibold font-heading hover:text-[#FF561C] transition-colors break-all block"
                >
                  {data.email}
                </a>
              </div>
            </div>
          )}

          {data.website && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 flex items-start gap-4 sm:gap-5 shadow-sm border border-gray-100 hover:border-[#FF561C]/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#fff4ee] border border-orange-200/70 text-[#FF561C] flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="space-y-1.5 min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF561C] block">
                  Website
                </span>
                <a
                  href={normalizeWebsiteUrl(data.website)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg text-gray-900 font-semibold font-heading hover:text-[#FF561C] transition-colors break-all block"
                >
                  {data.website}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
