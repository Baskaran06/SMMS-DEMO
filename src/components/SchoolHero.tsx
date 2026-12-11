import Hero12 from './ui/hero-12';

export function SchoolHero(){
  return <div className="hero12-school"><Hero12
    title="Curious minds. Bright futures."
    established="Shri Maruthi · Krishnagiri · Est. 1990"
    description="A place to learn with purpose, find your voice, and grow into who you can be."
    backgroundImage="/assets/images/gallery/DSC_7471.JPG"
    backgroundAlt="Students gathered for assembly in the Shri Maruthi school courtyard"
    animation="subtle"
    primaryCTA={{ctaEnabled:true,text:'Explore admissions',link:'/admissions',size:'default'}}
  /></div>;
}
