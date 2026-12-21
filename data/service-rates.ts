// Single source of truth for Adil Mukhi's base rates (CAD, per hour).
// The visible rate card on /services and the schema.org price data both read from here,
// so the numbers can never drift apart. Change a rate here and both update.

export type RateKey = "keynote" | "workshop" | "panel" | "mc" | "interviews" | "consulting"

export type RateRow = {
  key: RateKey
  label: string
  detail: string
  /** Per hour, CAD. null means the format is not offered in that mode. */
  forProfit: { inPerson: number | null; online: number | null } | null
  nonprofit: { inPerson: number | null; online: number | null } | null
  /** Consulting is one rate for every organization type. */
  allOrganizations?: { inPerson: number | null; online: number | null }
  schemaNoun: string
}

export const RATE_CURRENCY = "CAD"
export const TRAVEL_NOTE = "In person rates are plus travel, accommodation and meals when travel is needed."
export const MINIMUM_NOTE =
  "Quotes start at these base hourly rates. Preparation time, custom content and multi session projects are quoted per project."

export const rateRows: RateRow[] = [
  {
    key: "keynote",
    label: "Keynote speaking",
    detail: "Talks for conferences, schools, galas and company events",
    forProfit: { inPerson: 400, online: 200 },
    nonprofit: { inPerson: 200, online: 100 },
    schemaNoun: "keynote speaking",
  },
  {
    key: "workshop",
    label: "Interactive workshops",
    detail: "Hands on sessions for youth, staff and leadership teams",
    forProfit: { inPerson: 400, online: 200 },
    nonprofit: { inPerson: 200, online: 100 },
    schemaNoun: "interactive workshop",
  },
  {
    key: "panel",
    label: "Panels and moderation",
    detail: "Panelist or moderator for discussions and fireside chats",
    forProfit: { inPerson: 400, online: 200 },
    nonprofit: { inPerson: 200, online: 100 },
    schemaNoun: "panel speaking or moderation",
  },
  {
    key: "mc",
    label: "Event facilitation and MC",
    detail: "Hosting and facilitating live or virtual events",
    forProfit: { inPerson: 400, online: 200 },
    nonprofit: { inPerson: 200, online: 100 },
    schemaNoun: "event facilitation and MC",
  },
  {
    key: "interviews",
    label: "Interviews and podcasts",
    detail: "Media appearances and podcast guest spots (online)",
    forProfit: { inPerson: null, online: 200 },
    nonprofit: { inPerson: null, online: 100 },
    schemaNoun: "interview, podcast guest, or media appearance",
  },
  {
    key: "consulting",
    label: "Youth advisory consulting",
    detail: "Youth advocacy, engagement, policy review, research and curriculum input",
    forProfit: null,
    nonprofit: null,
    allOrganizations: { inPerson: 150, online: 75 },
    schemaNoun: "consulting",
  },
]

const travel = ", plus travel, accommodation, and meals if needed"

/** schema.org PriceSpecification list for one rate row. */
export function priceSpecs(key: RateKey) {
  const row = rateRows.find((r) => r.key === key)
  if (!row) return []
  const out: Record<string, unknown>[] = []
  const push = (
    price: number | null,
    audience: string,
    mode: "InPerson" | "Online",
    who: string,
  ) => {
    if (price == null) return
    out.push({
      "@type": "PriceSpecification",
      price: String(price),
      priceCurrency: RATE_CURRENCY,
      eligibleCustomerType: audience,
      priceType: mode,
      unitText: "HOUR",
      description: `Base hourly ${mode === "InPerson" ? "in person" : "online"} ${row.schemaNoun} rate for ${who}${
        mode === "InPerson" && key !== "consulting" ? travel : ""
      }.`,
    })
  }
  if (row.allOrganizations) {
    push(row.allOrganizations.inPerson, "Organization", "InPerson", "any organization")
    push(row.allOrganizations.online, "Organization", "Online", "any organization")
  }
  if (row.forProfit) {
    push(row.forProfit.inPerson, "For-Profit Company", "InPerson", "for-profit companies")
    push(row.forProfit.online, "For-Profit Company", "Online", "for-profit companies")
  }
  if (row.nonprofit) {
    push(row.nonprofit.inPerson, "Nonprofit Organization", "InPerson", "nonprofits and social good organizations")
    push(row.nonprofit.online, "Nonprofit Organization", "Online", "nonprofits and social good organizations")
  }
  return out
}
