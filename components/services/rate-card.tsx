import { Button } from "@/components/ui/button"
import { MINIMUM_NOTE, RATE_CURRENCY, TRAVEL_NOTE, rateRows } from "@/data/service-rates"

// All four speaking types share one rate, so a single block reads cleaner than a wide table.
const speaking = rateRows.find((row) => row.key === "keynote")!
const consulting = rateRows.find((row) => row.key === "consulting")!
const speakingTypes = rateRows.filter((row) => row.key !== "consulting").map((row) => row.label)

export function RateCard({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div id="rates" className="scroll-mt-24 rounded-lg border border-primary/30 bg-gradient-to-r from-primary/5 to-primary/10 p-6">
      <div className="mb-4 flex flex-col items-start gap-3">
        <h4 className="text-lg font-semibold text-primary">Base hourly rates ({RATE_CURRENCY} per hour)</h4>
        <Button asChild size="lg" className="h-auto whitespace-normal px-8 py-3 text-center text-base font-semibold">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book your free 15 minute call
          </a>
        </Button>
      </div>
      <p className="mb-4 text-sm italic text-muted-foreground">
        Public speaker, consultant and youth advocate. Every engagement starts with a free 15 minute call.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h5 className="mb-1 text-base font-semibold text-primary">Public Speaking</h5>
          <p className="mb-3 text-xs text-muted-foreground">Same rate for {speakingTypes.join(", ").toLowerCase()}.</p>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground">For-Profit Companies</p>
              <ul className="ml-3 mt-1 space-y-1">
                <li>
                  • <strong>In-Person:</strong> ${speaking.forProfit?.inPerson}/hour
                </li>
                <li>
                  • <strong>Online:</strong> ${speaking.forProfit?.online}/hour
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-foreground">Non-Profit &amp; Social Good</p>
              <ul className="ml-3 mt-1 space-y-1">
                <li>
                  • <strong>In-Person:</strong> ${speaking.nonprofit?.inPerson}/hour
                </li>
                <li>
                  • <strong>Online:</strong> ${speaking.nonprofit?.online}/hour
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h5 className="mb-1 text-base font-semibold text-primary">Consulting Services</h5>
          <p className="mb-3 text-xs text-muted-foreground">Same rate for every organization type.</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              • <strong>In-Person:</strong> ${consulting.allOrganizations?.inPerson}/hour
            </li>
            <li>
              • <strong>Online:</strong> ${consulting.allOrganizations?.online}/hour
            </li>
          </ul>
        </div>
      </div>

      <p className="mt-4 text-xs italic text-muted-foreground">{TRAVEL_NOTE} {MINIMUM_NOTE}</p>
    </div>
  )
}
