"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="block">
      <span className="sr-only">Search products</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search shoes, category, color..."
        className="h-12 w-full rounded-full border border-ink/10 bg-white px-5 text-sm text-ink outline-none transition placeholder:text-graphite/50 focus:border-ink focus:ring-4 focus:ring-ink/10"
        type="search"
      />
    </label>
  );
}
