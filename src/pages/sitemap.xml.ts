import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { services, servicePath } from '../data/services';
export const GET:APIRoute = async ({site}) => {
  const origin = site ?? new URL('https://massage-peredelkino.pages.dev');
  const posts = await getCollection('blog',({data})=>!data.draft);
  const paths = ['/','/uslugi/','/kontakty/','/blog/','/protivopokazaniya/',...services.map(s=>servicePath(s.id)),...posts.map(p=>'/blog/'+p.id+'/')];
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+new URL(p,origin)+'</loc></url>').join('')+'</urlset>';
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
