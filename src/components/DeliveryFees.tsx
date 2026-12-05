import { deliveryTiers } from "@/data/delivery";
import { formatCHF } from "@/data/vehicles";

export function DeliveryFees() {
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-primary">
      <div className="grid grid-cols-[1fr_auto] gap-x-4 bg-muted/40 px-4 py-2.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>Distance depuis notre agence la plus proche</span>
        <span className="text-right">Frais</span>
      </div>
      <ul className="divide-y divide-border">
        {deliveryTiers.map((t) => (
          <li
            key={t.label}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 px-4 py-2.5 text-sm"
          >
            <span>{t.label}</span>
            <span className="whitespace-nowrap text-right font-display text-[13px] sm:text-sm">
              {t.fee !== null ? formatCHF(t.fee) : t.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
