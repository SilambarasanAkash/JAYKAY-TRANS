import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import { SERVICES_LIST } from '../data/services';

export default function Services({ onSelectServiceEnquiry }) {
  const [activeServiceModal, setActiveServiceModal] = useState(null);

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="py-20 sm:py-24 lg:py-28 bg-[#F7F9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Services"
            description="Reliable solutions for cleaner environments and essential operations."
          />
          <p className="text-sm font-medium text-[#697773] max-w-md leading-relaxed">
            Every engagement is backed by 17+ years of operational experience, owned heavy-duty
            transport capability, and coordinated site teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {SERVICES_LIST.map((service, index) => (
            <div
              key={service.id}
              className={`flex ${
                index === 2
                  ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.875rem)] md:mx-auto lg:col-span-1 lg:max-w-none'
                  : ''
              }`}
            >
              <ServiceCard
                service={service}
                index={index}
                onLearnMore={setActiveServiceModal}
                onEnquireService={onSelectServiceEnquiry}
              />
            </div>
          ))}
        </div>
      </div>

      <ServiceModal
        service={activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onEnquire={onSelectServiceEnquiry}
      />
    </section>
  );
}
