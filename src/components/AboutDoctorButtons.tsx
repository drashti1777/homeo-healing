"use client";

import { BrandButton } from "@/components/BrandButton";

export function AboutDoctorButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <BrandButton href="/book-appointment" variant="primary">
        Book Consultation
      </BrandButton>
      <BrandButton href="/contact" variant="outline">
        Contact Clinic
      </BrandButton>
    </div>
  );
}
