interface SectionTitleProps {
  en: string;
  title?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({
  en,
  title,
  align = 'left',
}: SectionTitleProps) {
  return (
    <div
      className={`section-heading ${
        align === 'center' ? 'section-heading--center' : ''
      }`.trim()}
    >
      <p className="section-heading__en">{en}</p>
      {title && <h2 className="section-heading__title">{title}</h2>}
      <span className="section-heading__line" aria-hidden="true" />
    </div>
  );
}
