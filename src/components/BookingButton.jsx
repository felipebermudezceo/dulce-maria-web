import { booking } from "../data/booking";
import { openBooking } from "../lib/booking";
import { trackButton } from "../lib/analytics";
import { Icon } from "./Icon";

export function BookingButton({ className = "btn btn-book", label = booking.button, iconSize = 20, onClick, ...rest }) {
  return (
    <button
      type="button"
      className={className}
      onClick={(event) => {
        trackButton("agendar-online", event.currentTarget, booking.url);
        onClick?.(event);
        openBooking();
      }}
      {...rest}
    >
      <Icon name="calendar" size={iconSize} />
      {label}
    </button>
  );
}
