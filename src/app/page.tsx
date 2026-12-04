import Portfolio from "@/components/portfolio";
import { createClient } from "@supabase/supabase-js";
import type { Project, Social } from "@/lib/types";
export const revalidate = 60;
export default async function Home() {
 let projects:Project[]=[]; let social:Social[]=[];
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(url&&key){const db=createClient(url,key);const [p,s]=await Promise.all([db.from("portfolio_projects").select("*").eq("published",true).order("featured",{ascending:false}).order("sort_order"),db.from("portfolio_social_links").select("*").eq("enabled",true).order("sort_order")]);projects=(p.data||[]) as Project[];social=(s.data||[]) as Social[];}
 return <Portfolio initialProjects={projects} initialSocial={social}/>;
}