import type { FormEvent } from 'react';
import { BookOpen, FilePlus2 } from 'lucide-react';
import type { AdminItem, BlogPayload } from '../../../admin/api';
import { adminClasses } from '../adminClasses';
import AdminField from './AdminField';
import AdminSectionHeading from './AdminSectionHeading';
import ContentList from './ContentList';

type BlogSectionProps = { post: BlogPayload; posts: AdminItem[]; onChange: (key: keyof BlogPayload, value: string) => void; onTagsChange: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void };

const BlogSection = ({ post, posts, onChange, onTagsChange, onSubmit }: BlogSectionProps) => (
  <section className={adminClasses.card}>
    <AdminSectionHeading eyebrow="Nowy wpis" title="Dodaj wpis na blogu" description="Treść wpisu możesz formatować za pomocą Markdown." />
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2"><AdminField label="Tytuł" value={post.title} onChange={value => onChange('title', value)} /><AdminField label="Slug" hint="np. czego-nauczylem-sie" value={post.slug} onChange={value => onChange('slug', value)} /></div>
      <AdminField label="Zajawka" value={post.excerpt} onChange={value => onChange('excerpt', value)} area />
      <AdminField label="Treść wpisu" hint="Markdown" value={post.contentMarkdown} onChange={value => onChange('contentMarkdown', value)} area />
      <div className="grid gap-5 md:grid-cols-2"><AdminField label="Kategoria" value={post.category} onChange={value => onChange('category', value)} /><AdminField label="URL obrazka" value={post.imageUrl} onChange={value => onChange('imageUrl', value)} /></div>
      <AdminField label="Tagi" hint="oddziel przecinkami" required={false} value={post.tags.join(', ')} onChange={onTagsChange} />
      <div className="flex justify-end border-t border-primary/10 pt-5"><button className={adminClasses.button}><FilePlus2 className="h-4 w-4" />Opublikuj wpis</button></div>
    </form>
    <ContentList title="Ostatnie wpisy" icon={<BookOpen className="text-primary" />} items={posts} />
  </section>
);

export default BlogSection;
