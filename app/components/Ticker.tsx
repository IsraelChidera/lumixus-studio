// A market-style ticker under the hero: the services we run, mixed with the
// numbers they move. No figures, so nothing here is a claim to prove. The
// list is rendered twice for a seamless loop; the copy is hidden from screen
// readers, which hear the list once.
const ITEMS: { text: string; metric?: boolean }[] = [
  { text: "Strategy" },
  { text: "▲ Clients won", metric: true },
  { text: "Websites" },
  { text: "Landing pages" },
  { text: "▼ Cost per client", metric: true },
  { text: "Meta ads" },
  { text: "Google ads" },
  { text: "▲ Calls booked", metric: true },
  { text: "Video editing" },
  { text: "Content" },
  { text: "▼ Reply time", metric: true },
  { text: "SEO" },
  { text: "Follow-up automation" },
  { text: "▲ Pipeline", metric: true },
];

const Row = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex shrink-0 gap-11 pr-11" aria-hidden={hidden || undefined}>
    {ITEMS.map((item) => (
      <li
        key={item.text}
        className={`whitespace-nowrap font-mono text-[13px] sm:text-[14px] uppercase tracking-[0.08em] ${
          item.metric ? "text-lilac" : "text-fog/90"
        }`}
      >
        {item.text}
        <span className="ml-11 text-white/25" aria-hidden="true">
          /
        </span>
      </li>
    ))}
  </ul>
);

const Ticker = () => (
  <div className="overflow-hidden bg-ink py-[18px]" aria-label="What we run and what it moves">
    <div className="ticker-track flex w-max">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default Ticker;
