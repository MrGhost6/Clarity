export interface Task {
  step: number;
  title: string;
  description: string;
  estimatedTime: string;
}

export interface TaskPlan {
  goal: string;
  timeline: string;
  difficulty: string;
  tasks: Task[];
  totalTime: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}
