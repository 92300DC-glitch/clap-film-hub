import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedFilms } from '@/components/home/FeaturedFilms';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';
import poster2027 from '@/assets/editions/2027/affiche-2027.jpg.asset.json';

import { PartnersSection } from '@/components/home/PartnersSection';

const Index = () => {
  const { language } = useTranslation();
  const isFrench = language === 'fr';
  return (
    <Layout>
      <HeroSection />
      <section className="bg-primary py-16 lg:py-24">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-bold uppercase tracking-widest mb-4">
              {isFrench ? '18e édition · 2027' : '18th edition · 2027'}
            </p>
            <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tight text-primary-foreground mb-6">
              {isFrench ? 'Appel à films 2027' : '2027 call for films'}
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              {isFrench ? 'Du 1er janvier au 31 mars 2027' : 'From January 1 to March 31, 2027'}
            </p>
            <Button asChild className="bg-accent text-accent-foreground font-bold uppercase h-auto py-4 px-6 border-4 border-accent">
              <Link to="/participer">
                {isFrench ? 'Découvrir les modalités' : 'View submission details'}
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <img src={poster2027.url} alt={isFrench ? 'Affiche PTITCLAP 2027 — 18e édition, appel à films du 1er janvier au 31 mars 2027' : 'PTITCLAP 2027 poster — 18th edition, call for films January 1 to March 31, 2027'} className="w-full max-w-lg mx-auto h-auto border-4 border-accent shadow-brutal" loading="lazy" />
        </div>
      </section>
      <FeaturedFilms />
      
      <PartnersSection />
    </Layout>
  );
};

export default Index;
