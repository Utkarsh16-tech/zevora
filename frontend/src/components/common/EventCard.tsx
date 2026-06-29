import { Calendar, Clock, MapPin, User } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

export interface EventCardProps {
  /** Event title. */
  title: string;
  /** Category label shown as a badge (e.g. "Tech", "Music"). */
  category: string;
  /** Human-readable date, e.g. "Sat, 18 Jul 2026". */
  date: string;
  /** Human-readable time, e.g. "9:00 AM". */
  time: string;
  /** Venue or city, e.g. "Bengaluru, India". */
  location: string;
  /** Name of the event host/organizer. */
  host: string;
  /** Ticket price. Use 0 (the default) for a free event. */
  price?: number;
  /** Currency symbol used when the event is paid. */
  currency?: string;
  /** Optional banner image URL; a gradient placeholder is shown when omitted. */
  bannerUrl?: string;
  /** Called when the user clicks "View Details". */
  onViewDetails?: () => void;
  className?: string;
}

function EventCard({
  title,
  category,
  date,
  time,
  location,
  host,
  price = 0,
  currency = "₹",
  bannerUrl,
  onViewDetails,
  className = "",
}: EventCardProps) {
  const isFree = price <= 0;
  const priceLabel = isFree ? "Free" : `${currency}${price.toLocaleString()}`;

  return (
    <Card
      className={`flex h-full flex-col transition-shadow hover:shadow-md ${className}`.trim()}
      footer={
        <Button variant="primary" fullWidth onClick={onViewDetails}>
          View Details
        </Button>
      }
    >
      {/* Banner */}
      <div className="mb-4 aspect-[16/9] overflow-hidden rounded-lg">
        {bannerUrl ? (
          <img
            src={bannerUrl}
            alt={`${title} banner`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            role="img"
            aria-label={`${title} banner placeholder`}
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600"
          >
            <span className="text-sm font-semibold text-white/90">Zevora</span>
          </div>
        )}
      </div>

      {/* Category + Price */}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {category}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isFree
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {priceLabel}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>

      {/* Details */}
      <dl className="mt-4 space-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <dt className="sr-only">Date</dt>
          <dd>{date}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <dt className="sr-only">Time</dt>
          <dd>{time}</dd>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <dt className="sr-only">Location</dt>
          <dd>{location}</dd>
        </div>
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <dt className="sr-only">Host</dt>
          <dd>
            Hosted by <span className="font-medium text-slate-700">{host}</span>
          </dd>
        </div>
      </dl>
    </Card>
  );
}

export default EventCard;
