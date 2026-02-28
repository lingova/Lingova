import React from 'react';
import CareersHero from '@/components/careers/CareersHero';
import WhyWorkWithUs from '@/components/careers/WhyWorkWithUs';
import OpenPositions from '@/components/careers/OpenPositions';
import ApplicationProcess from '@/components/careers/ApplicationProcess';
import TalentPool from '@/components/careers/TalentPool';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Careers at Lingova | Join Our Team',
    description: 'Join Lingova and help shape the future of language learning. We are looking for passionate teachers and team members. Remote friendly.',
};

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-surface-light">
            <CareersHero />
            <WhyWorkWithUs />
            <OpenPositions />
            <ApplicationProcess />
            <TalentPool />
        </div>
    );
}
