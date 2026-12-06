import type { ChangeEvent } from 'react';

type AdminFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  area?: boolean;
  required?: boolean;
  hint?: string;
};

const AdminField = ({ label, value, onChange, area = false, required = true, hint }: AdminFieldProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value);
  const className = 'mt-2 block w-full rounded-xl border-2 border-primary/15 bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <label className="block text-sm text-foreground">
      <span>{label}</span>
      {hint && <span className="ml-2 text-xs text-muted-foreground">{hint}</span>}
      {area ? <textarea required={required} value={value} onChange={handleChange} className={`${className} min-h-32 resize-y`} /> : <input required={required} value={value} onChange={handleChange} className={className} />}
    </label>
  );
};

export default AdminField;
