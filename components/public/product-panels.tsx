import { cn } from "@/lib/utilities/cn";

type PanelProps = {
  className?: string;
};

export function DashboardPanel({ className }: PanelProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-2xl",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 text-xs text-white/40">apex-technology.app / dashboard</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-[140px_1fr]">
        <div className="hidden space-y-2 sm:block">
          {["Overview", "Projects", "Messages", "Invoices"].map((item, i) => (
            <div
              key={item}
              className={cn(
                "rounded-md px-3 py-2 text-xs",
                i === 0 ? "bg-accent/20 text-white" : "text-white/45"
              )}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Active plans", value: "3" },
              { label: "Open tasks", value: "12" },
              { label: "Approvals", value: "2" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
              >
                <p className="text-[10px] uppercase tracking-wide text-white/40">
                  {stat.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <p className="text-xs text-white/50">Project progress</p>
            <div className="mt-3 space-y-2">
              {[
                { name: "Business Website", pct: 78 },
                { name: "SEO Program", pct: 54 },
              ].map((row) => (
                <div key={row.name}>
                  <div className="mb-1 flex justify-between text-[11px] text-white/60">
                    <span>{row.name}</span>
                    <span>{row.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MessagingPanel({ className }: PanelProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-2xl",
        className
      )}
    >
      <div className="border-b border-white/10 px-4 py-3">
        <p className="text-xs font-medium text-white/80">Project messages</p>
        <p className="text-[11px] text-white/40">Northline Clinic Website</p>
      </div>
      <div className="space-y-3 p-4">
        {[
          {
            who: "Apex Design",
            text: "Homepage layout is ready for review.",
            me: false,
          },
          {
            who: "You",
            text: "Looks good — please refine the CTA section.",
            me: true,
          },
          {
            who: "Apex Design",
            text: "Updated. Revision uploaded to Approvals.",
            me: false,
          },
        ].map((msg) => (
          <div
            key={msg.text}
            className={cn("flex", msg.me ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-lg px-3 py-2 text-xs",
                msg.me
                  ? "bg-accent text-white"
                  : "border border-white/10 bg-white/[0.04] text-white/80"
              )}
            >
              {!msg.me ? (
                <p className="mb-1 text-[10px] font-semibold text-accent">{msg.who}</p>
              ) : null}
              {msg.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DeliveryPanel({ className }: PanelProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-2xl",
        className
      )}
    >
      <div className="border-b border-white/10 px-4 py-3">
        <p className="text-xs font-medium text-white/80">Delivery timeline</p>
      </div>
      <div className="space-y-0 p-4">
        {[
          { title: "Onboarding complete", state: "done" },
          { title: "Design in progress", state: "active" },
          { title: "Development", state: "next" },
          { title: "Launch & support", state: "next" },
        ].map((item, i, arr) => (
          <div key={item.title} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "mt-1 size-2.5 rounded-full",
                  item.state === "done" && "bg-emerald-400",
                  item.state === "active" && "bg-accent shadow-[0_0_0_4px_rgba(37,99,235,0.25)]",
                  item.state === "next" && "bg-white/20"
                )}
              />
              {i < arr.length - 1 ? (
                <span className="my-1 w-px flex-1 bg-white/10" />
              ) : null}
            </div>
            <div className="pb-5">
              <p
                className={cn(
                  "text-sm",
                  item.state === "active" ? "font-semibold text-white" : "text-white/65"
                )}
              >
                {item.title}
              </p>
              <p className="text-[11px] capitalize text-white/35">{item.state}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
