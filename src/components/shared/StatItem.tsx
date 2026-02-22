import { useCountUp } from '@/hooks/useCountUp';

interface StatItemProps {
  value: number;
  label: string;
  suffix: string;
  color?: string;
}

export function StatItem({ value, label, suffix, color = 'bg-primary' }: StatItemProps) {
  const { count, ref } = useCountUp(value, 2000);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
        {count}
        <span className="text-primary">{suffix}</span>
      </div>
      <div className={`h-1 w-12 ${color} mx-auto rounded-full mb-2`} />
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}
