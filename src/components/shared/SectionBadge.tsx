import { ChevronRight } from 'lucide-react';

interface SectionBadgeProps {
  text: string;
}

export function SectionBadge({ text }: SectionBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 px-4 py-1.5 bg-primary text-white text-sm font-medium rounded-full">
      <ChevronRight className="h-4 w-4" />
      {text}
    </span>
  );
}
