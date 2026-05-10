import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import { luxuryExperience } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LuxurySection() {
  return (
    <section
      id="luxury"
      className="relative overflow-hidden py-24 md:py-36 bg-bg-primary"
    >
      {/* Decorative Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-accent-gold/40 to-transparent" />

      <div className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <SectionHeading
          headline={luxuryExperience.headline}
          subheadline={luxuryExperience.subheadline}
        />

        {/* Features */}
        <div className="mt-20 md:mt-28 space-y-24 md:space-y-32">
          {luxuryExperience.features.map((feature, i) => (
            <LuxuryFeature
              key={feature.title}
              feature={feature}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function LuxuryFeature({
  feature,
  index,
}: {
  feature: {
    title: string;
    description: string;
    image: string;
  };
  index: number;
}) {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const isReversed = index % 2 !== 0;

  return (
    <div
      ref={ref}
      className={`
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-10
        lg:gap-16
        xl:gap-20
        items-center

        ${isReversed ? "lg:[&>*:first-child]:order-2" : ""}
      `}
    >
      {/* Image */}
      <motion.div
        initial={{
          opacity: 0,
          x: isReversed ? 50 : -50,
        }}
        animate={
          inView
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: isReversed ? 50 : -50 }
        }
        transition={{
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative group"
      >
        <div className="relative overflow-hidden rounded-[28px] aspect-[16/10]">
          <img
            src={feature.image}
            alt={feature.title}
            loading="lazy"
            className="
              w-full
              h-full
              object-cover

              transition-transform
              duration-[1800ms]
              ease-out

              group-hover:scale-[1.03]
            "
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Accent Line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={
          inView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 30 }
        }
        transition={{
          duration: 0.8,
          delay: 0.2,
        }}
        className="
          max-w-xl

          mx-auto
          lg:mx-0

          text-center
          lg:text-left
        "
      >
        {/* Index */}
        <div className="text-[11px] uppercase tracking-[0.35em] text-accent-gold/60 mb-5">
          0{index + 1}
        </div>

        {/* Title */}
        <h3
          className="
            font-display
            font-bold
            text-white

            leading-[1]

            text-3xl
            sm:text-4xl
            lg:text-5xl

            cinematic-balance
          "
        >
          {feature.title}
        </h3>

        {/* Description */}
        <p
          className="
            mt-6

            text-base
            sm:text-lg

            leading-relaxed
            font-light

            text-text-secondary
          "
        >
          {feature.description}
        </p>

        {/* Accent */}
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: 70 } : { width: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
          }}
          className="
            h-px
            bg-accent-gold/40

            mt-8

            mx-auto
            lg:mx-0
          "
        />
      </motion.div>
    </div>
  );
}