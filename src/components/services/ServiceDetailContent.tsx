"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { buttonClasses } from "@/components/ui/Button";
import CheckListItem from "@/components/ui/CheckListItem";
import { SERVICE_ICONS } from "@/lib/service-icons";
import type { ServiceDetail } from "@/lib/constants";
import { useBookingModal } from "@/components/booking/BookingModalProvider";

interface ServiceDetailContentProps {
  service: ServiceDetail;
  imageSrc: string;
}

export default function ServiceDetailContent({ service, imageSrc }: ServiceDetailContentProps) {
  const Icon = SERVICE_ICONS[service.icon];
  const { openBookingModal } = useBookingModal();

  return (
    <article
      style={{ paddingTop: "calc(7rem + var(--offer-bar-h, 0px))" }}
      className="px-6 pb-28 transition-[padding-top] duration-300 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Services
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8"
        >
          <motion.div
            variants={fadeUp}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent-300"
          >
            <Icon size={14} aria-hidden="true" />
            Our Services
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          >
            {service.title}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {service.subheading}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl border border-foreground/10 bg-surface shadow-[0_30px_70px_-20px_var(--shadow-float)]"
        >
          <Image
            src={imageSrc}
            alt={`${service.title} dashboard preview — Suryakant Automation`}
            fill
            priority
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="h-full w-full object-contain"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 flex flex-col gap-6"
        >
          {service.paragraphs.map((paragraph, i) => (
            <motion.p key={i} variants={fadeUp} className="text-base leading-relaxed text-muted sm:text-lg">
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16"
        >
          <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-foreground sm:text-3xl">
            Key benefits
          </motion.h2>
          <motion.ul variants={staggerContainer(0.1)} className="mt-8 flex flex-col gap-4">
            {service.benefits.map((benefit) => (
              <CheckListItem key={benefit}>{benefit}</CheckListItem>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong mt-20 rounded-3xl p-10 text-center sm:p-14"
        >
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
            Ready to put {service.title.toLowerCase()} to work?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
            Book a free strategy call and we&apos;ll map out exactly how this fits into your business.
          </p>
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={openBookingModal} className={buttonClasses("cta")}>
              Book a Free Strategy Call
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
