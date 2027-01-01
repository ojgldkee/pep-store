import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loadOrder, money, type Order } from "@/lib/commerce";
import { btn } from "@/lib/ui";

export const Route = createFileRoute("/order/$id")({
  component: OrderPage,
});

function OrderPage() {
  const { id } = Route.useParams();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    setOrder(loadOrder(id));
  }, [id]);

  if (order === undefined) return <div className="px-4 py-20" />;
  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <h1 className="font-serif text-4xl">We can’t find that order on this device.</h1>
        <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid", "mt-6")}>
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-14">
      <p className="text-xs tracking-kicker text-ink/50">Order {order.id}</p>
      <h1 className="mt-2 font-serif text-5xl">{order.shipsToday ? "It ships today." : "It ships tomorrow."}</h1>
      <p className="mt-3 text-ink/70">
        Confirmation for {order.email}. {order.shipsToday ? "Same-day dispatch, before the cutoff." : "The 3 PM Eastern cutoff has passed."}
      </p>
      <div className="mt-8 rounded-3xl border border-line bg-card p-5 text-sm">
        <p className="font-medium">{order.name}</p>
        <p className="text-ink/70">{order.address}</p>
        <ul className="mt-4 space-y-2 border-t border-line pt-4">
          {order.items.map((item) => (
            <li key={item.name + item.detail} className="flex justify-between gap-3">
              <span>
                {item.name} × {item.qty}
                <span className="block text-ink/50">{item.detail}</span>
              </span>
              <span className="tabular-nums">{money(item.total)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-line pt-4 font-medium">
          <span>Total</span>
          <span className="tabular-nums">{money(order.total)}</span>
        </p>
        <p className="mt-3 text-ink/60">Free shipping included. Research use only.</p>
      </div>
      <Link to="/shop" search={{ q: "", cat: "all" }} className={btn("solid", "mt-6")}>
        Keep browsing
      </Link>
    </div>
  );
}
