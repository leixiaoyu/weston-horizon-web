import Container from '@/components/Container';

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export default function PageHeader({eyebrow, title, intro}: Props) {
  return (
    <section className="pt-20 pb-12 md:pt-28 md:pb-16 bg-brand-cream">
      <Container>
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-widest text-brand-teal">
            {eyebrow}
          </p>
        )}
        <h1
          className={`text-4xl md:text-5xl font-extrabold tracking-tight text-brand-navy max-w-3xl${eyebrow ? ' mt-4' : ''}`}
        >
          {title}
        </h1>
        {intro && (
          <p className="mt-6 text-lg md:text-xl text-brand-navy/75 max-w-2xl leading-relaxed">
            {intro}
          </p>
        )}
      </Container>
    </section>
  );
}
