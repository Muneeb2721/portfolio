/* ================================================================== */
/* Demo builds — homepage featured work                               */
/*                                                                     */
/* Placeholder demo cards that show the kind of website a local       */
/* business can get through the Website Package. Links are explicit    */
/* placeholders (no live demo exists yet) and are marked as such for   */
/* screen readers. No real client work is implied.                     */
/* ================================================================== */

export type DemoIcon = "restaurant" | "carwash" | "fashion";

export interface DemoRecord {
  slug: string;
  title: string;
  /** One line on the problem this kind of website solves. */
  line: string;
  /** Icon key for the business type. */
  icon: DemoIcon;
  image: {
    src: string;
    alt: string;
  };
  /** Placeholder destination — replaced with a real demo URL later. */
  href: string;
}

export const demos: DemoRecord[] = [
  {
    slug: "restaurant-ordering-demo",
    title: "Restaurant Ordering Demo",
    line: "Customers browse your menu and send their order straight to your WhatsApp — no app to install, no commission per order.",
    icon: "restaurant",
    image: {
      src: "/images/demo-restaurant.png",
      alt: "Demo website for a restaurant with a menu of dishes and an Order on WhatsApp button",
    },
    href: "#",
  },
  {
    slug: "car-wash-booking-demo",
    title: "Car Wash Booking Demo",
    line: "Customers pick a time slot and book in a minute — you stop losing bookings while your hands are busy washing.",
    icon: "carwash",
    image: {
      src: "/images/demo-carwash.png",
      alt: "Demo website for a car wash service with a time-slot booking calendar",
    },
    href: "#",
  },
  {
    slug: "fashion-store-demo",
    title: "Fashion Store Demo",
    line: "A catalog your customers can browse anytime and order from directly in WhatsApp — your shop, open 24 hours.",
    icon: "fashion",
    image: {
      src: "/images/demo-fashion.png",
      alt: "Demo website for a fashion store with a grid of clothing products",
    },
    href: "#",
  },
];

export function getAllDemos(): DemoRecord[] {
  return demos;
}
