
import React from 'react';
import { Accordion } from '../../../components/ui2/Accordian';

function QandA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-gray-100 mb-10">
          Frequently Asked Questions
        </h2>
        <div className="max-w-4xl mx-auto space-y-4">
          <Accordion title="How do I register for a certification program?" className="border-none transition-all duration-400">
            Registration can be completed online through our portal. Simply create an account, select your desired certification, and proceed to payment to secure your spot.
          </Accordion>
          <Accordion title="Are there any prerequisites for the certifications?" className="border-none">
            Prerequisites vary by program. Basic certifications typically have no prerequisites, while advanced programs may require prior knowledge or completion of foundational courses.
          </Accordion>
          <Accordion title="How are the exams conducted?" className="border-none">
            Exams are conducted online and are proctored to ensure integrity. You'll need a stable internet connection and a computer with a webcam.
          </Accordion>
          <Accordion title="What is the validity period of the certificates?" className="border-none">
            Most certificates are valid for 3 years. After this period, you may need to take a refresher course or recertification exam to maintain your certified status.
          </Accordion>
          <Accordion title="Can I get a refund if I'm unable to complete the certification?" className="border-none">
            We offer a partial refund if you withdraw within the first two weeks of the program. After that period, refunds are not available, but you can defer your enrollment to the next session.
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export default QandA;
