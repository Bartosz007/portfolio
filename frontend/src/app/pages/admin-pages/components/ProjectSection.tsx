import type { FormEvent } from 'react';
import { FilePlus2, FolderKanban } from 'lucide-react';
import type { AdminItem, ProjectPayload } from '../../../admin/api';
import { adminClasses } from '../adminClasses';
import AdminField from './AdminField';
import AdminSectionHeading from './AdminSectionHeading';
import ContentList from './ContentList';

type ProjectSectionProps = { project: ProjectPayload; projects: AdminItem[]; onChange: (key: keyof ProjectPayload, value: string) => void; onTagsChange: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void };

const ProjectSection = ({ project, projects, onChange, onTagsChange, onSubmit }: ProjectSectionProps) => (
  <section className={adminClasses.card}>
    <AdminSectionHeading eyebrow="Nowy projekt" title="Dodaj projekt" description="Uzupełnij podstawowe informacje widoczne na stronie portfolio." />
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2"><AdminField label="Tytuł" value={project.title} onChange={value => onChange('title', value)} /><AdminField label="Slug" hint="np. moja-aplikacja" value={project.slug} onChange={value => onChange('slug', value)} /></div>
      <AdminField label="Krótki opis" value={project.summary} onChange={value => onChange('summary', value)} />
      <AdminField label="Opis projektu" value={project.description} onChange={value => onChange('description', value)} area />
      <div className="grid gap-5 md:grid-cols-2"><AdminField label="Kategoria" value={project.category} onChange={value => onChange('category', value)} /><AdminField label="Data / etykieta" value={project.publishedLabel} onChange={value => onChange('publishedLabel', value)} /></div>
      <AdminField label="URL obrazka" hint="pełny adres https://..." value={project.imageUrl} onChange={value => onChange('imageUrl', value)} />
      <AdminField label="Tagi" hint="oddziel przecinkami" required={false} value={project.tags.join(', ')} onChange={onTagsChange} />
      <div className="flex justify-end border-t border-primary/10 pt-5"><button className={adminClasses.button}><FilePlus2 className="h-4 w-4" />Dodaj projekt</button></div>
    </form>
    <ContentList title="Ostatnie projekty" icon={<FolderKanban className="text-primary" />} items={projects} />
  </section>
);

export default ProjectSection;
