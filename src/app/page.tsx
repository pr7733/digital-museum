"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls, Stars, Text } from "@react-three/drei";
import { Suspense, useState } from "react";
import { ArrowDown, ArrowUpRight, Compass, Move3D, Sparkles } from "lucide-react";

const collections = [
  { id: "01", name: "Space & Beyond", category: "ASTRONOMY", description: "Travel through distant worlds, stellar nurseries and the mysteries of our universe.", color: "#e8a86c", className: "space" },
  { id: "02", name: "Ancient Worlds", category: "HISTORY", description: "Explore the ideas, inventions and monuments that shaped human civilization.", color: "#c98a5d", className: "ancient" },
  { id: "03", name: "Art & Imagination", category: "CREATIVITY", description: "Discover how artists transform observation and emotion into visual worlds.", color: "#83b8a8", className: "art" },
  { id: "04", name: "Future Technology", category: "INNOVATION", description: "Meet the ideas shaping tomorrow, from intelligent machines to new computing.", color: "#80b8e8", className: "future" }
];

function Sculpture({ position, color, kind }: { position: [number, number, number]; color: string; kind: number }) {
  return <Float speed={1.2 + kind * 0.15} rotationIntensity={0.35} floatIntensity={0.55}>
    <mesh position={position} rotation={[0.25 * kind, 0.4 * kind, 0]}>
      {kind === 0 ? <icosahedronGeometry args={[0.85, 1]} /> : kind === 1 ? <torusKnotGeometry args={[0.55, 0.18, 120, 16]} /> : kind === 2 ? <torusGeometry args={[0.62, 0.16, 24, 80]} /> : <octahedronGeometry args={[0.8, 1]} />}
      <meshStandardMaterial color={color} metalness={0.72} roughness={0.2} emissive={color} emissiveIntensity={0.16} />
    </mesh>
  </Float>;
}

function MuseumWorld() {
  return <>
    <color attach="background" args={["#101211"]} />
    <fog attach="fog" args={["#101211", 8, 23]} />
    <ambientLight intensity={0.8} />
    <spotLight position={[0, 8, 5]} intensity={65} angle={0.65} penumbra={0.8} color="#f2d7ad" />
    <pointLight position={[-5, 1, -3]} intensity={22} color="#779ad5" />
    <pointLight position={[5, 2, -4]} intensity={24} color="#d18b69" />
    <Stars radius={45} depth={30} count={1100} factor={2.2} fade speed={0.35} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#252827" metalness={0.45} roughness={0.55} />
    </mesh>
    <gridHelper args={[24, 48, "#665744", "#343632"]} position={[0, -1.98, 0]} />
    <Sculpture position={[-3.3, 0.2, -2]} color="#d9a16c" kind={0} />
    <Sculpture position={[-1.1, 0.35, -3.3]} color="#c48b62" kind={1} />
    <Sculpture position={[1.2, 0.25, -3.2]} color="#75b6a2" kind={2} />
    <Sculpture position={[3.4, 0.3, -1.8]} color="#79b6df" kind={3} />
    <Text position={[0, 2.5, -4.7]} fontSize={0.38} color="#ead9bd" anchorX="center" letterSpacing={0.12}>THE GRAND HALL</Text>
    <Environment preset="city" />
    <OrbitControls makeDefault target={[0, 0, -1.4]} enablePan={false} minDistance={5} maxDistance={12} minPolarAngle={0.8} maxPolarAngle={1.8} />
  </>;
}

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState("01");
  return <main>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">D</span><span>DIGITAL<span className="muted">MUSEUM</span></span></a>
      <nav><a href="#experience">EXPERIENCE</a><a href="#collections">COLLECTIONS</a><a href="#about">ABOUT</a></nav>
      <a className="header-cta" href="#experience">ENTER MUSEUM <ArrowUpRight size={14}/></a>
    </header>

    <section className="hero" id="about">
      <div className="hero-copy">
        <p className="eyebrow"><span className="live-dot"/> AN IMMERSIVE DIGITAL EXPERIENCE</p>
        <h1>Explore<br/><em>beyond</em><br/>reality.</h1>
        <p className="hero-description">A new kind of museum. Wander through extraordinary worlds, discover remarkable stories and experience knowledge in 3D.</p>
        <div className="hero-actions"><a className="button-primary" href="#experience">EXPLORE THE MUSEUM <ArrowUpRight size={16}/></a><a className="text-link" href="#collections">VIEW COLLECTIONS <ArrowDown size={14}/></a></div>
        <div className="hero-foot"><span>01 — 04</span><span>FOUR WORLDS. INFINITE CURIOSITY.</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract orbital sculpture">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
        <div className="hero-gem"><div className="gem-core"/><div className="gem-ring ring-a"/><div className="gem-ring ring-b"/></div>
        <span className="art-note note-top">FIG. 001 <i>THE UNKNOWN</i></span><span className="art-note note-bottom">A SPACE FOR CURIOSITY <i>EST. MMXXV</i></span>
      </div>
      <a className="scroll-cue" href="#experience"><span/> SCROLL TO DISCOVER</a>
    </section>

    <section className="intro">
      <p className="eyebrow">NOT JUST A GALLERY.</p><h2>A place to <em>experience</em> knowledge.</h2>
      <p>Move through immersive spaces, get closer to the details and follow your curiosity wherever it leads.</p>
    </section>

    <section className="experience section-wrap" id="experience">
      <div className="section-heading"><div><p className="eyebrow">01 / THE MAIN GALLERY</p><h2>Step inside.</h2></div><p>Look around. Explore the space.<br/>The museum is yours to discover.</p></div>
      <div className="scene-frame">
        <div className="scene-top"><span><span className="live-dot"/> LIVE 3D ENVIRONMENT</span><span>INTERACTIVE GALLERY / 001</span></div>
        <div className="canvas"><Canvas camera={{position:[0,1.4,8],fov:48}} dpr={[1,1.5]}><Suspense fallback={null}><MuseumWorld/></Suspense></Canvas></div>
        <div className="scene-bottom"><div><p className="eyebrow">THE GRAND HALL</p><h3>{entered ? "Welcome inside." : "Your journey begins here."}</h3></div><button onClick={()=>setEntered(!entered)}>{entered ? "RESET EXPERIENCE" : "ENTER THE GALLERY"} <Move3D size={15}/></button></div>
        <div className="scene-hints"><span>DRAG TO LOOK AROUND</span><span>SCROLL TO ZOOM</span><span>EXPLORE IN 3D</span></div>
      </div>
      <p className="scene-caption">An interactive 3D environment. Drag to rotate, scroll to zoom and explore the gallery from every angle.</p>
    </section>

    <section className="collections section-wrap" id="collections">
      <div className="section-heading"><div><p className="eyebrow">02 / THE COLLECTIONS</p><h2>Four worlds.<br/><em>One universe.</em></h2></div><p>Every doorway leads somewhere<br/>worth discovering.</p></div>
      <div className="collection-grid">{collections.map((item)=> <button key={item.id} className={`collection-card ${item.className} ${active===item.id?"selected":""}`} onClick={()=>setActive(item.id)}>
        <div className="card-visual"><span className="card-number">{item.id}</span><div className="card-orb"><span/></div><span className="card-category">{item.category}</span></div>
        <div className="card-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><ArrowUpRight className="card-arrow" size={20}/></div>
      </button>)}</div>
      <div className="collection-detail"><span className="eyebrow">SELECTED COLLECTION / {active}</span><p>{collections.find(x=>x.id===active)?.description}</p><span className="detail-hint"><Sparkles size={14}/> More exhibition stories coming soon</span></div>
    </section>

    <section className="closing"><p className="eyebrow">CURIOSITY HAS NO FINISH LINE</p><h2>Keep looking<br/><em>closer.</em></h2><a className="button-primary" href="#about">RETURN TO THE BEGINNING <ArrowUpRight size={16}/></a></section>
    <footer><a className="brand" href="#"><span className="brand-mark">D</span><span>DIGITAL<span className="muted">MUSEUM</span></span></a><p>AN OPEN SPACE FOR CURIOUS MINDS.</p><span>© 2026 DIGITALMUSEUM — INTERACTIVE EXPERIENCE</span></footer>
  </main>;
}