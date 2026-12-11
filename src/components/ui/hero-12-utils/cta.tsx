import Link from 'next/link';
import { cn } from '../../../lib/utils';
import { ArrowUpRight } from '../../icons';

export interface CtaProps {
  ctaEnabled: boolean;
  text: string;
  link: string;
  size?: 'default' | 'sm' | 'lg';
}

export function Cta({cta,invert=false,className}:{cta:CtaProps;invert?:boolean;className?:string}){
  if(!cta.ctaEnabled)return null;
  return <Link href={cta.link} className={cn('hero12-cta',invert&&'hero12-cta--invert',`hero12-cta--${cta.size??'default'}`,className)}>{cta.text}<ArrowUpRight size={18} aria-hidden="true"/></Link>;
}
