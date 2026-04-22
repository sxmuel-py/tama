import {
  Bike,
  ChefHat,
  CircleCheck,
  PackageCheck,
  Salad,
  ShieldCheck,
  Sparkles,
  Soup,
  Store,
  TimerReset,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Category = {
  id: string;
  label: string;
  image: string;
  icon: LucideIcon;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price: string;
  amount: number;
  description: string;
  image: string;
  eta: string;
  tag: string;
};

export type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "Menu", href: "#menu" },
  { label: "Bulk Orders", href: "#bulk-order" },
  { label: "Catering", href: "#why-us" },
  { label: "About Us", href: "#footer" },
  { label: "Reviews", href: "#cta" },
  { label: "Contact", href: "#footer" },
];

export const heroFeatures: Feature[] = [
  {
    title: "Fast Delivery",
    description: "At your doorstep",
    icon: Bike,
  },
  {
    title: "Daily Fresh",
    description: "Cooked with love",
    icon: ChefHat,
  },
  {
    title: "Bulk Orders",
    description: "For events & offices",
    icon: PackageCheck,
  },
  {
    title: "Quality Food",
    description: "You can trust",
    icon: ShieldCheck,
  },
];

export const categories: Category[] = [
  {
    id: "ewa",
    label: "Ewa Agoyin",
    image: "/images/ewa/ewa-aganyin-bean.jpg",
    icon: UtensilsCrossed,
  },
  {
    id: "soups",
    label: "Soups & Meals",
    image: "/images/ewa/ewa-agoyin-beef-plantain.jpg",
    icon: Soup,
  },
  {
    id: "bowls",
    label: "Food Bowls",
    image: "/images/ewa/ewa-agoyin-plantain.jpg",
    icon: Salad,
  },
  {
    id: "swallow",
    label: "Swallow",
    image: "/images/ewa/ewa-agoyin-bread.jpg",
    icon: Store,
  },
  {
    id: "drinks",
    label: "Drinks",
    image: "/images/ewa/ewa-agoyin-plantain.jpg",
    icon: Wine,
  },
];

export const products: Product[] = [
  {
    id: "ewa-classic",
    name: "Classic Ewa Agoyin",
    categoryId: "ewa",
    price: "₦2,500",
    amount: 2500,
    description: "Silky mashed beans with proper agoyin sauce and soft agege bread.",
    image: "/images/ewa/ewa-aganyin-bean.jpg",
    eta: "20-25 mins",
    tag: "Best seller",
  },
  {
    id: "ewa-plantain",
    name: "Ewa Agoyin + Plantain",
    categoryId: "bowls",
    price: "₦3,500",
    amount: 3500,
    description: "A richer combo with caramelised dodo and a deep pepper finish.",
    image: "/images/ewa/ewa-agoyin-plantain.jpg",
    eta: "25-30 mins",
    tag: "Fan favorite",
  },
  {
    id: "ewa-bread-combo",
    name: "Ewa + Agege Bread Combo",
    categoryId: "soups",
    price: "₦3,000",
    amount: 3000,
    description: "Street-style Ewa Agoyin plated with bread for that proper Lagos feel.",
    image: "/images/ewa/ewa-agoyin-bread.jpg",
    eta: "20-25 mins",
    tag: "Lagos style",
  },
  {
    id: "ewa-beef-combo",
    name: "Ewa Agoyin Protein Combo",
    categoryId: "soups",
    price: "₦4,500",
    amount: 4500,
    description: "Beans, dodo and beef for customers who want a fuller midday order.",
    image: "/images/ewa/ewa-agoyin-beef-plantain.jpg",
    eta: "30-35 mins",
    tag: "Premium",
  },
];

export const benefits: Benefit[] = [
  {
    title: "Hygienically Prepared",
    description: "We keep it clean, safe & healthy.",
    icon: CircleCheck,
  },
  {
    title: "Fresh Ingredients",
    description: "We use only the best ingredients.",
    icon: Sparkles,
  },
  {
    title: "Fast & Reliable Delivery",
    description: "Your food, delivered hot & on time.",
    icon: TimerReset,
  },
  {
    title: "Customer Satisfaction",
    description: "We don’t joke with your happiness.",
    icon: ShieldCheck,
  },
];

export const footerHighlights = [
  { title: "7AM - 9PM", subtitle: "Everyday" },
  { title: "Lagos Based", subtitle: "We deliver fast" },
  { title: "Safe Packaging", subtitle: "Your food is secure" },
  { title: "100% Satisfaction", subtitle: "We care about you" },
];
