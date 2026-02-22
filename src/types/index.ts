export interface Doctor {
  id: string;
  name: string;
  nameKey?: string;
  specialty: string;
  specialtyKey?: string;
  image: string;
  rating: number;
  votes: number;
  fees: number;
  clinic: string;
  location: string;
  availability: string[];
  isAvailableToday: boolean;
  about?: string;
  services?: string[];
}

export interface Specialty {
  id: string;
  name: string;
  nameKey?: string;
  image: string;
  doctorCount: number;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  rating: number;
  title: string;
  content: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: {
    day: string;
    month: string;
  };
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
