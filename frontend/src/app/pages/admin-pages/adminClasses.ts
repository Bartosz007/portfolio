export const adminClasses = {
  card: 'rounded-3xl border-2 border-primary/15 bg-white p-6 shadow-sm md:p-8',
  input: 'mt-2 block w-full rounded-xl border-2 border-primary/15 bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20',
  button: 'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary px-5 py-3 text-white transition hover:border-primary-hover hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60',
  secondaryButton: 'inline-flex items-center gap-2 rounded-xl border-2 border-primary/20 px-5 py-3 text-foreground transition hover:border-primary hover:bg-secondary',
  tabCount: 'rounded-full bg-white/20 px-2 py-0.5 text-xs',
} as const;
