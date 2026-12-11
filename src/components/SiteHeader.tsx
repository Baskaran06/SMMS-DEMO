'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from './icons';
import { SCHOOL_INFO } from '../data/schoolData';

const links = [
  { label: 'Our school', href: '/about' }, { label: 'Learning', href: '/curriculum' },
  { label: 'Campus life', href: '/facilities' }, { label: 'Results', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' }, { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  useEffect(() => { if (dialog.current?.open) dialog.current.close(); setOpen(false); }, [path]);
  const show = () => { setOpen(true); dialog.current?.showModal(); };
  const hide = () => { dialog.current?.close(); setOpen(false); };
  return <>
    <header className="fresh-header"><Link className="fresh-brand" href="/" aria-label="Shri Maruthi School home"><img src={SCHOOL_INFO.crestLogo} alt="" /><span><strong>Shri Maruthi</strong><small>Matriculation Higher Secondary School</small></span></Link><nav className="fresh-nav" aria-label="Main navigation">{links.map((item) => <Link href={item.href} key={item.href} aria-current={path === item.href ? 'page' : undefined}>{item.label}</Link>)}</nav><div className="fresh-header__actions"><Link className="fresh-header__apply" href="/admissions">Admissions <ArrowUpRight size={16} /></Link><button className="fresh-menu-button" type="button" onClick={show} aria-expanded={open} aria-label="Open navigation"><Menu size={21} /></button></div></header>
    <dialog ref={dialog} className="fresh-drawer" aria-label="Mobile navigation"><div className="fresh-drawer__top"><Link href="/" onClick={hide}>Shri Maruthi</Link><button type="button" onClick={hide} aria-label="Close navigation"><X size={21} /></button></div><nav>{links.map((item) => <Link href={item.href} key={item.href} onClick={hide}>{item.label}<ArrowUpRight size={16} /></Link>)}</nav><a href={`tel:${SCHOOL_INFO.primaryPhones[0]}`}>Call the school · {SCHOOL_INFO.primaryPhones[0]}</a></dialog>
  </>;
}
