'use client';

import FAQ from '@/components/home/FAQ/FAQ';
import PageTitle from '@/components/PageTitle/PageTitle';

export default function FAQPage() {
    return (
        <div className="min-h-screen">
            {/* Page Title */}
            <PageTitle heading="FAQ" text="Frequently Asked Questions" />

            {/* FAQ Section */}
            <FAQ />
        </div>
    );
}
