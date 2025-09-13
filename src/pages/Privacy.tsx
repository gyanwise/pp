import React, { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Privacy: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | PeoplePower.in';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground mt-2">How we collect, use, and protect your data.</p>
        </header>
        <article className="prose prose-neutral max-w-none">
          <section>
            <h2>Introduction</h2>
            <p>PeoplePower.in respects your privacy and is committed to protecting your personal data. This policy explains how we handle your information.</p>
          </section>
          <section>
            <h2>Data We Collect</h2>
            <p>We collect information you provide (like complaints, contact details) and technical data for security and analytics.</p>
          </section>
          <section>
            <h2>Your Rights</h2>
            <p>You can request access, correction, or deletion of your data by contacting help@peoplepower.in.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
