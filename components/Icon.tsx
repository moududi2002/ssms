import type { IconName } from "@/lib/data";

/* হালকা লাইন-আইকন সেট (বাইরের কোনো প্যাকেজ ছাড়া) */
const P: Record<IconName, string> = {
  hand: "M7 11V6a1.5 1.5 0 0 1 3 0v4m0-1V4.5a1.5 1.5 0 0 1 3 0V10m0-4.5a1.5 1.5 0 0 1 3 0V11m0-3a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3 14.5a1.6 1.6 0 0 1 2.4-2.1L7 14",
  piggy: "M19 10c1 0 2 .8 2 2v1h-2a6 6 0 0 1-2 3v3h-3v-2h-4v2H7v-3a6 6 0 0 1-2-4.5C5 8 8 6 11.5 6H14l3-2v3.5c.8.6 1.5 1.5 2 2.5zM15 10h.01",
  book: "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5zm0 15a2 2 0 0 0 2 2h13v-4",
  health: "M12 21s-7-4.4-9-9a5 5 0 0 1 9-4 5 5 0 0 1 9 4c-2 4.6-9 9-9 9zM9 12h2v-2h2v2h2v2h-2v2h-2v-2H9z",
  water: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zm-3 11a3 3 0 0 0 3 3",
  home: "M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10",
  wheel: "M10 4a2 2 0 1 0 0-.01M9 8v6h6l3 5M9 11h6M7.5 11.5A5 5 0 1 0 14 18",
  cow: "M5 8l-2-3m16 3l2-3M6 8h12v6a6 6 0 0 1-12 0V8zm3 7h.01M15 15h.01M10 19h4",
  tools: "M14.7 6.3a4 4 0 0 0 5 5L14 17l-4 4-3-3 4-4 5.7-5.7zM3 21l4-4M10 3L6 7l3 3 4-4",
  child: "M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm-5 3l5 1 5-1M12 11v5m0 0l-3 5m3-5l3 5",
  relief: "M3 9l9-5 9 5v10l-9 5-9-5V9zm9 5V4m0 10l9-5m-9 5l-9-5",
  cloth: "M8 3l4 3 4-3 5 4-3 3-2-1v12H8V9L6 10 3 7l5-4z",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 3l.7 1.6L19.3 5l-1.6.7L17 7.3l-.7-1.6L14.7 5l1.6-.4z",
  mosque: "M12 3c-3 2-5 4-5 6.5h10C17 7 15 5 12 3zM5 21V11h14v10M3 21h18M10 21v-4a2 2 0 0 1 4 0v4M4 11V7m16 4V7",
  tree: "M12 22v-7m0 0l-3-3m3 3l3-3M12 2a5 5 0 0 1 5 5 4 4 0 0 1-1 7H8a4 4 0 0 1-1-7 5 5 0 0 1 5-5z",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4.5-6.5",
  user: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-8 10a8 8 0 0 1 16 0",
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3zm-3 10l2 2 4-4",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm-4 -1l-2 8 6-3 6 3-2-8",
  sitemap: "M10 3h4v4h-4zM3 17h4v4H3zm7 0h4v4h-4zm7 0h4v4h-4zM12 7v5M5 17v-5h14v5",
  id: "M4 4h16v16H4zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-3 5a3 3 0 0 1 6 0m3-7h3m-3 3h3",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  pin: "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-14v5l3 2",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  chart: "M3 3v18h18M7 15v3m4-7v7m4-10v10m4-13v13",
  check: "M20 6L9 17l-5-5",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zm4 4a2 2 0 0 0 4 0",
  file: "M14 3H6v18h12V7l-4-4zm0 0v4h4M9 13h6m-6 4h6",
  logout: "M15 4h4v16h-4M10 17l5-5-5-5m5 5H3",
  menu: "M3 6h18M3 12h18M3 18h18",
  wallet: "M3 7h16v12H3zM3 7l12-4v4m2 7h.01",
  collect: "M4 4h16v6H4zm2 6v10h12V10M10 14h4",
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={P[name]} />
    </svg>
  );
}
