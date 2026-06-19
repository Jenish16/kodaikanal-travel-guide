export function Checklist({ items, checked, setChecked }) {
  const toggle = (item) => {
    setChecked((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest/10">
      <h3 className="text-2xl font-black text-bark">Packing checklist</h3>
      <p className="mt-2 text-sm text-forest/70">A simple on-screen packing aid. It resets when the page refreshes.</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <label key={item} className="flex cursor-pointer items-center gap-3 rounded-2xl bg-cloud p-3 text-sm font-semibold text-forest">
            <input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} className="h-5 w-5 accent-forest" />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}
