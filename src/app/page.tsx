import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Toolkit } from '@/components/sections/Toolkit';
import { Work } from '@/components/sections/Work';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Toolkit />
      <Services />
      <Contact />
    </>
  );
}
