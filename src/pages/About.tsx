import React, { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const About: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | PeoplePower.in';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">About PeoplePower.in</h1>
          <p className="text-muted-foreground mt-2">Empowering citizens to raise their voice for a better India.</p>
        </header>
        <article className="prose prose-neutral max-w-none">
          <section>
            <h2>Our Mission</h2>
            <p>We simplify how citizens file complaints, track progress, and collaborate with authorities.</p>
          </section>
          <section>
            <h2>What We Do</h2>
            <p>From smart routing to transparent tracking, we make governance accessible and responsive.</p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>Reach us at help@peoplepower.in. We’re here to help.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default About;
