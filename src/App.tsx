/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroAndPillars } from './components/IntroAndPillars';
import { ActivitiesSection } from './components/ActivitiesSection';
import { PlanningSection } from './components/PlanningSection';
import { MembershipSection } from './components/MembershipSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/reviews/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('');

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJoinFromNav = () => {
    setContactSubject('Demande d’inscription au club furiousboostfit');
    scrollToId('contact');
  };

  const handleSelectPlan = (planName: string, planId: string) => {
    setSelectedPlanId(planId);
    setContactSubject(`Abonnement ${planName}`);
    scrollToId('contact');
  };

  const handleBookActivity = (activityTitle: string) => {
    setContactSubject(`Activité : ${activityTitle}`);
    scrollToId('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#1A1B1E] text-white">
        <Navbar onJoinClick={handleJoinFromNav} />

        <main>
          <HeroSection
            onDiscoverClick={() => scrollToId('bienvenue')}
            onPlansClick={() => scrollToId('abonnements')}
          />

          <IntroAndPillars />

          <ActivitiesSection onBookActivity={handleBookActivity} />

          <PlanningSection />

          <MembershipSection
            selectedPlanId={selectedPlanId}
            onSelectPlan={handleSelectPlan}
          />

          <AboutSection />

          <GallerySection />

          <ReviewsSection />

          <ContactSection preselectedSubject={contactSubject} />
        </main>

        <Footer />

        <BackToTop />
      </div>
    </MotionConfig>
  );
}

