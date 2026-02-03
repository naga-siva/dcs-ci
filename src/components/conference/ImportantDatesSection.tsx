import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

const dates = [
  {
    date: "13 February 2026",
    event: "Call for Papers Opens",
    status: "upcoming",
  },
  {
    date: "13 April 2026",
    event: "CFP Closes",
    status: "upcoming",
  },
  {
    date: "15 June 2026",
    event: "Acceptance Notification",
    status: "upcoming",
  },
];

export function ImportantDatesSection() {
  return (
    <section className="section-spacing">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Content */}
          <div>
            <h2 className="mb-4 text-foreground">Important Dates</h2>
            <p className="mb-8 text-muted-foreground">
              Mark your calendar for these key milestones. All deadlines are at 23:59 GMT+8.
            </p>

            <div className="space-y-4">
              {dates.map((item, index) => (
                <div
                  key={item.event}
                  className="flex items-start gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-accent/30 animate-slide-in-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-accent/10">
                    <Calendar className="h-5 w-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.event}</p>
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                  </div>
                  <span className="date-badge capitalize">{item.status}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="cta" asChild>
                <Link to="/dates">
                  View All Dates
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Visual element */}
          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 p-8">
              <div className="h-full rounded-xl border border-accent/20 bg-card/50 backdrop-blur grid-pattern flex items-center justify-center">
                <div className="text-center">
                  <div className="mb-4 text-6xl font-bold text-primary">2026</div>
                  <div className="text-lg font-medium text-accent">September 2–3</div>
                  <div className="mt-2 text-sm text-muted-foreground">Buford, Georgia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
