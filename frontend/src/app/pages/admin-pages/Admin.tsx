import { useCallback, useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ArrowLeft, BookOpen, FolderKanban, LogOut } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router';
import { createPost, createProject, getPosts, getProjects, isAuthenticated, logout } from '../../admin/api';
import type { AdminItem, BlogPayload, ProjectPayload } from '../../admin/api';
import BlogSection from './components/BlogSection';
import ProjectSection from './components/ProjectSection';
import { adminClasses } from './adminClasses';

type ActiveTab = "projects" | 'blog';

const emptyProject: ProjectPayload = { title: '', slug: '', summary: '', description: '', imageUrl: '', category: 'Web development', color: '#6b8e6f', publishedLabel: '2026', isPublished: true, tags: [] };
const emptyPost: BlogPayload = { title: '', slug: '', excerpt: '', contentMarkdown: '', imageUrl: '', category: 'Technologia', isPublished: true, tags: [] };
const parseTags = (value: string) => value.split(',').map(tag => tag.trim()).filter(Boolean);

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ActiveTab>("projects");
  const [projects, setProjects] = useState<AdminItem[]>([]);
  const [posts, setPosts] = useState<AdminItem[]>([]);
  const [project, setProject] = useState(emptyProject);
  const [post, setPost] = useState(emptyPost);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const refreshContent = useCallback(async () => {
    try {
      const [projectItems, postItems] = await Promise.all([getProjects(), getPosts()]);
      setProjects(projectItems);
      setPosts(postItems);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Nie udało się pobrać danych.');
    }
  }, []);

  useEffect(() => { void refreshContent(); }, [refreshContent]);

  if (!isAuthenticated()) return <Navigate to="/login" replace />;

  const updateProject = (key: keyof ProjectPayload, value: string) => setProject(current => ({ ...current, [key]: value }));
  const updatePost = (key: keyof BlogPayload, value: string) => setPost(current => ({ ...current, [key]: value }));

  const handleProjectSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    try { await createProject(project); setProject(emptyProject); setMessage('Projekt został dodany.'); await refreshContent(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Nie udało się dodać projektu.'); }
  };

  const handlePostSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError('');
    try { await createPost(post); setPost(emptyPost); setMessage('Wpis został dodany.'); await refreshContent(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Nie udało się dodać wpisu.'); }
  };

  const selectTab = (tab: ActiveTab) => { setActiveTab(tab); setMessage(''); setError(''); };

  return (
    <main className="min-h-screen bg-background px-5 py-8 md:px-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Link to="/" className="mb-3 inline-flex items-center gap-2 text-sm text-primary"><ArrowLeft className="h-4 w-4" />Strona portfolio</Link>
            <h1 className="text-4xl text-foreground md:text-5xl">Panel treści</h1>
            <p className="mt-2 text-body-text">Zarządzaj projektami i wpisami w jednym miejscu.</p>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }} className={adminClasses.secondaryButton}><LogOut className="h-4 w-4" />Wyloguj</button>
        </header>

        {(message || error) && <div className={`mb-6 rounded-xl p-4 ${error ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>{error || message}</div>}

        <nav className="mb-6 flex gap-1 rounded-2xl border-2 border-primary/10 bg-white p-1.5 shadow-sm" aria-label="Sekcje panelu">
          <TabButton active={activeTab === "projects"} onClick={() => selectTab("projects")} icon={<FolderKanban className="h-4 w-4" />}>Projekty <span className={adminClasses.tabCount}>{projects.length}</span></TabButton>
          <TabButton active={activeTab === 'blog'} onClick={() => selectTab('blog')} icon={<BookOpen className="h-4 w-4" />}>Blog <span className={adminClasses.tabCount}>{posts.length}</span></TabButton>
        </nav>

        {activeTab === "projects" ? <ProjectSection project={project} projects={projects} onChange={updateProject} onTagsChange={value => setProject(current => ({ ...current, tags: parseTags(value) }))} onSubmit={handleProjectSubmit} /> : <BlogSection post={post} posts={posts} onChange={updatePost} onTagsChange={value => setPost(current => ({ ...current, tags: parseTags(value) }))} onSubmit={handlePostSubmit} />}
      </div>
    </main>
  );
};

const TabButton = ({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: ReactNode; children: ReactNode }) => <button onClick={onClick} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm transition ${active ? 'bg-primary text-white shadow-sm' : 'text-body-text hover:bg-secondary/60'}`}>{icon}{children}</button>;

export default Admin;
