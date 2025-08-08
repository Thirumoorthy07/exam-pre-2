export interface NavItem {
  title: string;
  href: string;
  icon?: React.ComponentType;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Project {
  title: string;
  description: string;
  url: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}