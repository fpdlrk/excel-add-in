import { setTheme } from "../lib/theme";

export const ChangeTheme = () => {
  return (
    <div className="flex gap-2">
      {(["blue", "dark", "white", "pink", "purple"] as const).map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className="rounded-md border border-border bg-card px-3 py-2 text-sm hover:bg-accent"
        >
          {t}
        </button>
      ))}
    </div>
  );
};
