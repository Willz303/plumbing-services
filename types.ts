
export interface Service {
  name: string;
  description: string;
  icon: string;
}

export interface Review {
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CompanyProfile {
  companyName: string;
  tagline: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  about: string;
  services: Service[];
  reviews: Review[];
}