interface PageHeaderProps {
  title: string;
  subtitle?: string;
  variant?: 'primary' | 'secondary';
}

export default function PageHeader({ title, subtitle, variant = 'primary' }: PageHeaderProps) {
  return (
    <div className={`page-header page-header--${variant}`}>
      <h1 className="page-header__title">{title}</h1>
      {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
    </div>
  );
}
