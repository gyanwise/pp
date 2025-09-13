import React, { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Terms: React.FC = () => {
  useEffect(() => {
    document.title = 'Terms of Service | PeoplePower.in';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Terms of Service</h1>
          <p className="text-muted-foreground mt-2">Please read these terms carefully before using PeoplePower.in.</p>
        </header>
        <article className="prose prose-neutral max-w-none">
          <section>
            <h2>Acceptance of Terms</h2>
            <p>By accessing or using PeoplePower.in, you agree to be bound by these Terms of Service.</p>
          </section>
          <section>
            <h2>Use of Platform</h2>
            <p>You agree to submit accurate information and not misuse the platform for fraudulent purposes.</p>
          </section>
          <section>
            <h2>Limitation of Liability</h2>
            <p>We strive for accuracy but make no warranties regarding completeness or timeliness of information.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
