type AdminSectionHeadingProps = { eyebrow: string; title: string; description: string };

const AdminSectionHeading = ({ eyebrow, title, description }: AdminSectionHeadingProps) => (
  <div className="mb-7 border-b border-primary/10 pb-5">
    <p className="mb-1 text-sm font-medium uppercase tracking-wider text-primary">{eyebrow}</p>
    <h2 className="text-3xl text-foreground">{title}</h2>
    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
  </div>
);

export default AdminSectionHeading;
