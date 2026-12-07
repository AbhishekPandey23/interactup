export function PageIntro({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-6">
      <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{lead}</p>
    </div>
  );
}

export function BuildingNote({ day, what }: { day: string; what: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-muted-foreground">
        <p className="font-semibold text-foreground">Being built: {day}</p>
        <p className="mt-1">{what}</p>
      </div>
    </div>
  );
}
