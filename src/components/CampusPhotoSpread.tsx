'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight } from './icons';
import Link from 'next/link';

const cards = [
  { src:'/assets/images/gallery/DSC_7703.JPG', alt:'Shri Maruthi school buses on campus', title:'Getting here together', rotation:-18 },
  { src:'/assets/images/events/science-exhibition.jpg', alt:'Students sharing a science exhibition project', title:'Ideas in action', rotation:-9 },
  { src:'/assets/images/gallery/DSC_7471.JPG', alt:'Students gathered for morning assembly', title:'A community that grows', rotation:0 },
  { src:'/assets/images/gallery/DSC_7768.JPG', alt:'Students playing volleyball at school', title:'Confidence through sport', rotation:9 },
  { src:'/assets/images/classrooms/smart-class.jpg', alt:'Students learning in a smart classroom', title:'Learning every day', rotation:18 },
];

export function CampusPhotoSpread(){
  const root=useRef<HTMLElement>(null);
  useGSAP(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>gsap.from('.campus-photo-spread__card',{y:45,opacity:0,duration:.75,stagger:.1,ease:'power3.out',clearProps:'opacity,y'}));
    return()=>mm.revert();
  },{scope:root});
  return <section className="campus-photo-spread" ref={root} aria-labelledby="campus-photo-spread-title"><header><div><p className="fresh-eyebrow">The school day, in moments</p><h2 id="campus-photo-spread-title">A little of everything that makes us.</h2></div><Link className="fresh-text-link" href="/activities">Explore campus life <ArrowRight size={17}/></Link></header><div className="campus-photo-spread__stage" aria-label="Photos of school life">{cards.map((card)=><figure className="campus-photo-spread__card" key={card.title} style={{'--card-rotation':`${card.rotation}deg`} as React.CSSProperties}><img src={card.src} alt={card.alt} loading="lazy" decoding="async"/><figcaption>{card.title}</figcaption></figure>)}</div></section>;
}
