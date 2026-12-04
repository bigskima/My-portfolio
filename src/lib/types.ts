export type Project = {
  id: string; slug: string; name: string; tagline: string | null; summary: string;
  story: string; role: string | null; category: string | null; status: string;
  logo_url: string | null; cover_url: string | null; website_url: string | null;
  app_url: string | null; github_url: string | null; technologies: string[];
  featured: boolean; published: boolean; sort_order: number;
};
export type Social = { id: string; platform: string; label: string | null; url: string; username: string | null; icon: string | null; enabled: boolean; sort_order: number };