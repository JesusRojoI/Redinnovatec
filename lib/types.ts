export type Lang = "es" | "en";

export type Localized = {
  es: string;
  en: string;
};

export type Product = {
  slug: string;
  number: string;
  title: string;
  price: number;
  level: Localized;
  cover: string;
  tagline: Localized;
  description: Localized;
  deliverables: Localized[];
  result: Localized;
  featured?: boolean;
};

export type CartItem = {
  slug: string;
  qty: number;
};

export type QuoteOrder = {
  name: string;
  email: string;
  quoteId: string;
  amount: number;
};

export type LastOrder = {
  reference: string;
  total: number;
  email: string;
  date: string;
  kind: "cart" | "quote";
};
