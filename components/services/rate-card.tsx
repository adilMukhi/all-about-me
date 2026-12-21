import { Button } from "@/components/ui/button"
import { MINIMUM_NOTE, RATE_CURRENCY, TRAVEL_NOTE, rateRows, type RateRow } from "@/data/service-rates"

const money = (n: number | null) => (n == null ? "n/a" : `$${n}`)

function Cells({ row }: { row: RateRow }) {
  if (row.allOrganizations) {
    return (
      <>
        <td className="px-3 py-3 text-center font-semibold text-foreground" colSpan={2}>
          {money(row.allOrganizations.inPerson)}
        </td>
        <td className="px-3 py-3 text-center font-semibold text-foreground" colSpan={2}>
          {money(row.allOrganizations.online)}
        </td>
      </>
    )
  }
  return (
    <>
      <td className="px-3 py-3 text-center font-semibold text-foreground">{money(row.forProfit?.inPerson ?? null)}</td>
      <td className="px-3 py-3 text-center font-semibold text-foreground">{money(row.forProfit?.online ?? null)}</td>
      <td className="px-3 py-3 text-center font-semibold text-foreground">{money(row.nonprofit?.inPerson ?? null)}</td>
      <td className="px-3 py-3 text-center font-semibold text-foreground">{money(row.nonprofit?.online ?? null)}</td>
    </>
  )
}

export function RateCard({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div id="rates" className="scroll-mt-24 rounded-lg border border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10 p-6">
      <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h4 className="text-lg font-semibold text-primary">Base hourly rates ({RATE_CURRENCY})</h4>
          <p className="mt-1 text-sm text-muted-foreground">
            Public speaker, consultant and youth advocate. Every engagement starts with a free 15 minute call.
          </p>
        </div>
        <Button asChild size="lg" className="px-8 py-3 text-base font-semibold">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book your free 15 minute call
          </a>
        </Button>
      </div>

      <div className="overflow-x-auto rounded-md bg-card">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <caption className="sr-only">Base hourly rates for speaking and consulting, in Canadian dollars</caption>
          <thead>
            <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" rowSpan={2} className="px-3 py-3 align-bottom">
                Service
              </th>
              <th scope="colgroup" colSpan={2} className="px-3 pt-3 text-center">
                For profit companies
              </th>
              <th scope="colgroup" colSpan={2} className="px-3 pt-3 text-center">
                Nonprofits and social good
              </th>
            </tr>
            <tr className="border-b text-xs text-muted-foreground">
              <th scope="col" className="px-3 pb-2 text-center font-medium">In person</th>
              <th scope="col" className="px-3 pb-2 text-center font-medium">Online</th>
              <th scope="col" className="px-3 pb-2 text-center font-medium">In person</th>
              <th scope="col" className="px-3 pb-2 text-center font-medium">Online</th>
            </tr>
          </thead>
          <tbody>
            {rateRows.map((row) => (
              <tr key={row.key} className="border-b last:border-0 align-top">
                <th scope="row" className="px-3 py-3 text-left font-medium text-foreground">
                  {row.label}
                  <span className="block text-xs font-normal text-muted-foreground">{row.detail}</span>
                </th>
                <Cells row={row} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
        <li>{MINIMUM_NOTE}</li>
        <li>{TRAVEL_NOTE}</li>
        <li>Consulting is one rate for every organization type: in person and online.</li>
      </ul>
    </div>
  )
}
