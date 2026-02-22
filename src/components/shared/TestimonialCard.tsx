import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-card relative">
      {/* Quote Icon */}
      <div className="absolute top-4 right-4 text-primary/20">
        <Quote className="h-8 w-8" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < testimonial.rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Title */}
      <h4 className="text-lg font-semibold text-gray-900 mb-2">{testimonial.title}</h4>

      {/* Content */}
      <p className="text-gray-600 text-sm mb-6 line-clamp-3">{testimonial.content}</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="font-medium text-gray-900">{testimonial.name}</span>
      </div>
    </div>
  );
}
