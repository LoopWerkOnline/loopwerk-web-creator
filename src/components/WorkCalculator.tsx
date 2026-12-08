import { useId, useState } from "react";

/**
 * Rekentool voor de blog "wat kost handmatig werk": keren per week × minuten × weken ÷ 60 = uren
 * per jaar, maal de kosten per uur. Rekent alleen in de browser; er wordt niets opgeslagen of
 * verstuurd.
 */
export type CalculatorValues = { perWeek: number; minutes: number; weeks: number; rate: number };

const nl = (n: number, digits = 0) =>
  n.toLocaleString("nl-NL", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const NBSP = "\u00a0";
const euro = (n: number) => `€${NBSP}${nl(Math.round(n))}`;

/** Een getal uit een invulveld; leeg of onzin telt als 0, en nooit buiten de grenzen. */
function parse(raw: string, max: number) {
  const n = Number(raw.replace(",", "."));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
}

function Field({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  sliderMax,
  step = 1,
  prefix,
  suffix,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  sliderMax: number;
  step?: number;
  prefix?: string;
  suffix?: string;
}) {
  const id = useId();
  const [text, setText] = useState<string | null>(null);
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold leading-snug text-ink">
          {label}
          {hint ? <span className="block font-normal text-ink/70">{hint}</span> : null}
        </label>
        <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-cream px-3 py-1.5 focus-within:border-forest">
          {prefix ? <span className="text-sm text-ink/70">{prefix}</span> : null}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            value={text ?? nl(value, value % 1 ? 2 : 0)}
            onFocus={(e) => {
              setText(String(value).replace(".", ","));
              e.currentTarget.select();
            }}
            onChange={(e) => {
              setText(e.target.value);
              onChange(parse(e.target.value, max));
            }}
            onBlur={() => setText(null)}
            className="w-16 bg-transparent text-right text-base font-semibold tabular-nums text-ink outline-none"
          />
          {suffix ? <span className="text-sm text-ink/70">{suffix}</span> : null}
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={sliderMax}
        step={step}
        value={Math.min(value, sliderMax)}
        onChange={(e) => {
          setText(null);
          onChange(Number(e.target.value));
        }}
        className="mt-3 w-full cursor-pointer accent-[#46604a]"
      />
    </div>
  );
}

export function WorkCalculator({
  defaults,
  rates,
}: {
  defaults: CalculatorValues;
  rates: { label: string; value: number }[];
}) {
  const [v, setV] = useState(defaults);
  const set = (key: keyof CalculatorValues) => (n: number) => setV((old) => ({ ...old, [key]: n }));

  const hours = (v.perWeek * v.minutes * v.weeks) / 60;
  const workweeks = hours / 40;
  const share = v.weeks > 0 ? Math.min(hours / (v.weeks * 40), 1) : 0;
  const cost = hours * v.rate;
  const changed = (Object.keys(defaults) as (keyof CalculatorValues)[]).some(
    (k) => v[k] !== defaults[k],
  );

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card shadow-sm md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
      <div className="space-y-6 p-6 md:p-8">
        <p className="eyebrow text-[0.7rem] text-forest">Reken het uit</p>
        <Field
          label="Hoe vaak per week?"
          hint="Aanvragen, offertes, orders, planningen: kies er één."
          value={v.perWeek}
          onChange={set("perWeek")}
          min={1}
          max={1000}
          sliderMax={100}
          suffix="×"
        />
        <Field
          label="Minuten voorwerk per keer"
          hint="Niet het vakwerk zelf. Wel alles eromheen: uitvragen, nabellen, overtypen, zoeken."
          value={v.minutes}
          onChange={set("minutes")}
          min={1}
          max={600}
          sliderMax={120}
          suffix="min"
        />
        <Field
          label="Werkweken per jaar"
          hint="Weet je het niet? Laat 46 staan."
          value={v.weeks}
          onChange={set("weeks")}
          min={1}
          max={52}
          sliderMax={52}
          suffix="wk"
        />
        <div>
          <Field
            label="Kosten per uur"
            value={v.rate}
            onChange={set("rate")}
            min={10}
            max={5000}
            sliderMax={600}
            step={0.1}
            prefix="€"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {rates.map((r) => (
              <button
                key={r.label}
                type="button"
                onClick={() => set("rate")(r.value)}
                aria-pressed={v.rate === r.value}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  v.rate === r.value
                    ? "border-forest bg-forest text-cream"
                    : "border-line text-ink/75 hover:border-forest/50"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex flex-col bg-[#23362A] p-6 text-cream md:p-8"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="eyebrow text-[0.7rem] text-[#D4A07E]">Jouw jaar in herhaling</p>
        <p className="mt-5 font-display text-6xl leading-none tabular-nums md:text-7xl">
          {nl(hours, hours % 1 ? 1 : 0)}
          <span className="ml-2 align-baseline font-sans text-lg text-cream/70">uur</span>
        </p>
        <p className="mt-2 text-sm text-cream/75">per jaar aan voorwerk</p>

        <div className="mt-7 space-y-4 border-t border-cream/15 pt-6 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-cream/75">Volle werkweken (40 uur)</p>
            <p className="text-lg font-semibold tabular-nums">{nl(workweeks, 1)}</p>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-cream/75">Deel van je werktijd</p>
              <p className="text-lg font-semibold tabular-nums">{nl(share * 100)}%</p>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream/15">
              <div
                className="h-full rounded-full bg-[#D4A07E] transition-[width] duration-300"
                style={{ width: `${share * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-7 rounded-xl bg-cream/[0.07] p-5">
          <p className="text-sm text-cream/75">Kosten per jaar</p>
          <p className="mt-1 font-display text-4xl leading-tight text-[#E2B699] tabular-nums md:text-5xl">
            {euro(cost)}
          </p>
        </div>

        <p className="mt-auto pt-6 text-xs leading-relaxed text-cream/60">
          keren per week × minuten × weken ÷ 60 = uren per jaar
        </p>
        {changed ? (
          <button
            type="button"
            onClick={() => setV(defaults)}
            className="mt-3 self-start text-xs font-semibold text-cream/85 underline underline-offset-4 hover:text-cream"
          >
            Terug naar het voorbeeld
          </button>
        ) : null}
      </div>
    </div>
  );
}
