import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const exhibits = [
  { slug:"cosmic-frontier", number:"01", category:"ASTRONOMY", title:"The Cosmic Frontier", intro:"A universe waiting to be explored.", description:"Travel through distant worlds, stellar nurseries and the mysteries of our universe. Space invites us to ask bigger questions about where we came from and what lies beyond.", gradient:"linear-gradient(135deg,#101d3b,#5c3b79 58%,#e18b70)", facts:[["OUR GALAXY","Milky Way","A barred spiral galaxy that contains our Solar System."],["LIGHT YEAR","Distance","The distance light travels in one year."],["THE SUN","A star","The star at the centre of our planetary system."]] },
  { slug:"ancient-civilizations", number:"02", category:"HISTORY", title:"Ancient Civilizations", intro:"Echoes of the people who came before us.", description:"Explore the ideas, inventions and monuments that shaped human civilization. Ancient societies developed writing, engineering, trade, art and governance whose influence can still be seen today.", gradient:"linear-gradient(135deg,#3b241e,#a65f39 58%,#e8bd82)", facts:[["MESOPOTAMIA","Writing","Among the earliest known writing systems emerged here."],["EGYPT","Architecture","Monumental building traditions span thousands of years."],["INDUS VALLEY","Urban planning","Cities featured carefully planned streets and drainage."]] },
  { slug:"art-and-imagination", number:"03", category:"CREATIVITY", title:"Art & Imagination", intro:"See the world through another perspective.", description:"Art is a record of human curiosity. Across materials, movements and cultures, artists communicate identity, challenge convention and imagine new possibilities.", gradient:"linear-gradient(135deg,#1b3331,#477a70 58%,#d7b47c)", facts:[["MEDIUM","Many forms","Painting, sculpture, photography and digital work."],["PROCESS","Experiment","Artists explore materials, methods and meaning."],["PURPOSE","Expression","Art can document, question, celebrate and inspire."]] },
  { slug:"future-of-technology", number:"04", category:"INNOVATION", title:"The Future of Technology", intro:"The future is something we build.", description:"Explore the ideas shaping tomorrow, from intelligent machines to next-generation computing. Discover how emerging technologies may change the way people communicate, create and solve problems.", gradient:"linear-gradient(135deg,#111c35,#315b83 58%,#70c6c2)", facts:[["ARTIFICIAL INTELLIGENCE","Learning systems","Software that performs tasks associated with human intelligence."],["ROBOTICS","Machines","Engineering systems that sense and act in the physical world."],["COMPUTING","New frontiers","Research continues into faster and more efficient computing."]] }
];

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return exhibits.map(({slug}) => ({slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params; const item=exhibits.find(x=>x.slug===slug);
  return item ? {title:`${item.title} | DigitalMuseum`,description:item.description,openGraph:{title:item.title,description:item.description}} : {};
}
export default async function ExhibitionPage({params}:Props){
  const {slug}=await params; const item=exhibits.find(x=>x.slug===slug); if(!item) notFound();
  return <main className="exhibition-page">
    <header className="header"><Link className="brand" href="/"><span className="brand-mark">D</span><span>DIGITAL<span className="muted">MUSEUM</span></span></Link><Link className="header-cta" href="/#collections"><ArrowLeft size={14}/> ALL COLLECTIONS</Link></header>
    <section className="exhibition-hero" style={{background:item.gradient}}><p className="eyebrow">DIGITALMUSEUM / EXHIBITION {item.number}</p><span className="exhibition-number">{item.number}</span><p className="eyebrow">{item.category}</p><h1>{item.title}</h1><p>{item.intro}</p></section>
    <section className="exhibition-content"><p className="eyebrow">THE STORY</p><h2>{item.intro}</h2><p className="exhibition-description">{item.description}</p><div className="fact-grid">{item.facts.map(([label,value,detail])=><article className="fact-card" key={label}><span>{label}</span><strong>{value}</strong><p>{detail}</p></article>)}</div><Link href="/#experience" className="button-primary">RETURN TO THE 3D GALLERY <ArrowUpRight size={16}/></Link></section>
    <footer><Link className="brand" href="/"><span className="brand-mark">D</span><span>DIGITAL<span className="muted">MUSEUM</span></span></Link><p>AN OPEN SPACE FOR CURIOUS MINDS.</p><span>© 2026 DIGITALMUSEUM</span></footer>
  </main>;
}