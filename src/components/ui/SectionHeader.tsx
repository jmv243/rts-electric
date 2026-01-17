import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && 'text-center', 'mb-12', className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">{title}</h2>
      {subtitle && (
        <p className="text-text-light text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div
        className={cn(
          'w-20 h-1 bg-secondary mt-4',
          centered ? 'mx-auto' : ''
        )}
      />
    </div>
  );
}
