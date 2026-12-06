import type { ReactNode } from 'react';
import type { AdminItem } from '../../../admin/api';

type ContentListProps = { title: string; icon: ReactNode; items: AdminItem[] };

const ContentList = ({ title, icon, items }: ContentListProps) => (
  <div className="mt-10 border-t border-primary/10 pt-6">
    <div className="mb-4 flex items-center gap-2">{icon}<h3 className="text-xl text-foreground">{title}</h3></div>
    {items.length === 0 ? <p className="text-sm text-muted-foreground">Brak elementów.</p> : <div className="divide-y divide-primary/10">{items.map(item => <div key={item.id} className="py-3 first:pt-0"><p className="text-sm text-foreground">{item.title}</p><p className="text-xs text-muted-foreground">/{item.slug} · {item.category}</p></div>)}</div>}
  </div>
);

export default ContentList;
