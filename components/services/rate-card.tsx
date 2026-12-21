import { Button } from "@/components/ui/button"
import { MINIMUM_NOTE, RATE_CURRENCY, TRAVEL_NOTE, rateRows, type RateRow } from "@/data/service-rates"

const money = (n: number | null) =>
  n == null ? (
    "n/a"
  ) : (
    <>
      ${n}
      <span className="text-[10px] font-normal text-muted-foreground">/hr</span>
    </>
  )

function Cells({ row }: { row: RateRow }) {
  if (row.allOrganizations) {
    return (
      <>
        <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground" colSpan={2}>
          {money(row.allOrganizations.inPerson)}
        </td>
        <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground" colSpan={2}>
          {money(row.allOrganizations.online)}
        </td>
      </>
    )
  }
  return (
    <>
      <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground">{money(row.forProfit?.inPerson ?? null)}</td>
      <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground">{money(row.forProfit?.online ?? null)}</td>
      <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground">{money(row.nonprofit?.inPerson ?? null)}</td>
      <td className="px-1 py-3 text-center font-semibold sm:px-2 text-foreground">{money(row.nonprofit?.online ?? null)}</td>
    </>
  )
}

export function RateCard({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div id="rates" className="scroll-mt-24 rounded-lg border border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10 p-2 sm:p-6">
      <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h4 className="text-lg font-semibold text-primary">Base hourly rates ({RATE_CURRENCY})</h4>
          <p className="mt-1 text-sm text-muted-foreground">
            Public speaker, consultant and youth advocate. Every engagement starts with a free 15 minute call.
          </p>
        </div>
        <Button asChild size="lg" className="h-auto w-full whitespace-normal px-6 py-3 text-center text-base font-semibold sm:w-auto sm:shrink-0">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book your free 15 minute call
          </a>
        </Button>
      </div>

      <div className="rounded-md bg-card">
        <table className="w-full table-fixed border-collapse text-xs sm:text-sm">
          <caption className="sr-only">Base hourly rates for speaking and consulting, in Canadian dollars per hour</caption>
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[17.5%]" />
            <col className="w-[17.5%]" />
            <col className="w-[17.5%]" />
            <col className="w-[17.5%]" />
          </colgroup>
          <thead>
            <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" rowSpan={2} className="px-2 py-3 align-bottom">
                Service<span className="block normal-case tracking-normal font-semibold text-foreground">Price per hour (CAD)</span>
              </th>
              <th scope="colgroup" colSpan={2} className="px-1 pt-3 text-center">
                For profit companies
              </th>
              <th scope="colgroup" colSpan={2} className="px-1 pt-3 text-center">
                Nonprofits and social good
              </th>
            </tr>
            <tr className="border-b text-xs text-muted-foreground">
              <th scope="col" className="px-1 pb-2 text-center font-medium">In person</th>
              <th scope="col" className="px-1 pb-2 text-center font-medium">Online</th>
              <th scope="col" className="px-1 pb-2 text-center font-medium">In person</th>
              <th scope="col" className="px-1 pb-2 text-center font-medium">Online</th>
            </tr>
          </thead>
          <tbody>
            {rateRows.map((row) => (
              <tr key={row.key} className="border-b last:border-0 align-top">
                <th scope="row" className="px-2 py-3 text-left font-medium text-foreground">
                  {row.label}
                  <span className="mt-0.5 hidden text-[11px] font-normal leading-snug text-muted-foreground sm:block sm:text-xs">{row.detail}</span>
                </th>
                <Cells row={row} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
        <li>All prices are per hour. {MINIMUM_NOTE}</li>
        <li>{TRAVEL_NOTE}</li>
        <li>Consulting is one rate for every organization type: in person and online.</li>
      </ul>
    </div>
  )
}
