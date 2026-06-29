import { ArrowRight, Calendar, MapPin, Sparkles } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";

const stats = [
  { value: "12K+", label: "Events" },
  { value: "3K+", label: "Hosts" },
  { value: "250K+", label: "Users" },
];

function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      {/* Soft decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -right-24 top-32 h-72 w-72 rounded-full bg-indigo-100 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 xl:px-8">
        {/* Left: copy + CTAs + stats */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Connecting Moments
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Discover Events <span className="text-blue-600">That Matter.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600 lg:mx-0">
            Connecting Moments. Explore workshops, concerts, hackathons, sports
            events and unforgettable experiences.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button variant="primary" size="lg">
              Explore Events
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg">
              Become a Host
            </Button>
          </div>

          {/* Quick stats */}
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 mx-auto lg:mx-0">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-3xl font-bold text-slate-900">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-sm text-slate-500">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: event preview card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Card
            className="shadow-xl"
            header={
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Featured
                </span>
                <span className="text-sm font-medium text-slate-500">
                  Tech
                </span>
              </div>
            }
            footer={
              <Button variant="primary" fullWidth>
                View Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          >
            {/* Banner placeholder */}
            <div
              className="mb-4 flex aspect-[16/10] items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600"
              role="img"
              aria-label="Event banner preview"
            >
              <span className="text-lg font-semibold text-white/90">
                Zevora Event
              </span>
            </div>

            <h3 className="text-xl font-semibold text-slate-900">
              Global Hackathon 2026
            </h3>

            <dl className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <dt className="sr-only">Date</dt>
                <dd>Sat, 18 Jul 2026 · 9:00 AM</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd>Bengaluru, India</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
