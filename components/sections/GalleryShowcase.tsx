"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import SafeImage from "@/components/ui/SafeImage";
import { galleryImages } from "@/lib/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function GalleryShowcase() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Vie campus"
          title="Une experience etudiante immersive"
          subtitle="Cours, events, networking et moments communautaires au coeur de Lome."
        />
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2200, disableOnInteraction: false }}
          loop
          spaceBetween={16}
          breakpoints={{
            320: { slidesPerView: 1.1 },
            768: { slidesPerView: 2.2 },
            1200: { slidesPerView: 3.2 }
          }}
        >
          {galleryImages.map((image) => (
            <SwiperSlide key={image}>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <SafeImage
                  src={image}
                  fallbackSrc="/images/fallback-campus.svg"
                  alt="Vie campus CDPS Togo"
                  width={800}
                  height={600}
                  className="h-[320px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}