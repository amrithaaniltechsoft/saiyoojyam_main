import {
  Users,
  BedDouble,
  Sparkles,
  Building2,
  Wifi,
  Utensils,
  ShieldCheck,
  Home,
  CheckCircle,
  CheckCircle2,
} from "lucide-react";

interface HighlightItem {
  label: string;
  value: string;
  icon?: string;
  detail?: string;
  items?: string[];
}

interface HighlightsData {
  subtitle: string;
  title: string;
  items: HighlightItem[];
}

function renderHighlightIcon(iconName?: string) {
  const props = { className: "w-6 h-6", strokeWidth: 1.9 };
  switch ((iconName || "").toLowerCase().trim()) {
    case "users":
      return <Users {...props} />;
    case "beddouble":
    case "bed":
      return <BedDouble {...props} />;
    case "building2":
    case "building":
      return <Building2 {...props} />;
    case "wifi":
      return <Wifi {...props} />;
    case "utensils":
    case "dining":
      return <Utensils {...props} />;
    case "shieldcheck":
    case "shield":
      return <ShieldCheck {...props} />;
    case "home":
      return <Home {...props} />;
    case "checkcircle":
    case "check":
      return <CheckCircle {...props} />;
    case "sparkles":
    default:
      return <Sparkles {...props} />;
  }
}

async function getHighlightsData(): Promise<HighlightsData | null> {
  const rawApiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost/saiyoojyam";
  const baseUrl = rawApiUrl.replace(/\/+$/, "");

  try {
    const res = await fetch(`${baseUrl}/api/about`, { cache: "no-store" });
    if (!res.ok) return null;

    const json = await res.json();
    if (json?.status && json?.data?.highlights) {
      const hl = json.data.highlights;
      const items: HighlightItem[] = Array.isArray(hl.items) ? hl.items : [];
      const subtitle = hl.subtitle?.trim() || "";
      const title = hl.title?.trim() || "";

      if (!title && items.length === 0) {
        return null;
      }

      return { subtitle, title, items };
    }
  } catch (err) {
    console.warn("Could not fetch highlights data from API:", err);
  }

  return null;
}

export async function AboutKeyHighlightsSection() {
  const data = await getHighlightsData();

  if (!data || (data.items.length === 0 && !data.title)) {
    return null;
  }

  return (
    <section
      aria-labelledby="key-highlights-heading"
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
                id="key-highlights-heading"
                className="text-3xl sm:text-5xl font-bold font-heading text-gray-950 mt-2 leading-tight"
              >
                {data.title}
              </h2>
            )}
          </div>
        )}

        {data.items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {data.items.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-start gap-4 transition-all shadow-sm border border-gray-100 hover:border-[#FF561C]/40 hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-[#fff4ee] border border-orange-200/70 text-[#FF561C] flex items-center justify-center shrink-0">
                  {renderHighlightIcon(item.icon)}
                </div>

                <div className="w-full space-y-2">
                  {item.label && (
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF561C] block">
                      {item.label}
                    </span>
                  )}
                  {item.value && (
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-950 font-heading tracking-tight leading-tight">
                      {item.value}
                    </h3>
                  )}

                  {item.detail && (
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                      {item.detail}
                    </p>
                  )}

                  {Array.isArray(item.items) && item.items.length > 0 && (
                    <ul className="pt-1 space-y-2">
                      {item.items.map((point, pIdx) => (
                        <li
                          key={`${point}-${pIdx}`}
                          className="flex items-center gap-2 text-sm sm:text-base text-gray-700 leading-snug"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#FF561C] shrink-0"
                            strokeWidth={2}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
