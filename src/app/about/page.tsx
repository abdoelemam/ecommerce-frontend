"use client";

import Link from "next/link";
import {
  Sparkles,
  Target,
  Eye,
  Users,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Shield,
  Zap,
} from "lucide-react";
import { useTranslation } from "@/i18n/LocaleProvider";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Gradient overlays */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.8 0.18 90 / 30%), transparent)",
          }}
        />
        <div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: "oklch(0.8 0.18 90)" }}
        />
        <div
          className="absolute bottom-10 left-[5%] w-96 h-96 rounded-full opacity-5 blur-3xl"
          style={{ background: "oklch(0.8 0.18 90)" }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(128,128,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 container mx-auto max-w-screen-xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Our Story
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            About{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.85 0.2 85), oklch(0.8 0.18 90), oklch(0.7 0.15 60))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AURORA
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A premium e-commerce destination crafted for those who appreciate
            quality, style, and an exceptional shopping experience.
          </p>
        </div>
      </section>

      {/* ─── Our Story ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-6">
              Our{" "}
              <span className="text-primary">Story</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                AURORA was born from a simple belief: online shopping should feel
                as premium and exciting as walking into the finest boutique.
                Founded in 2024, we set out to bridge the gap between digital
                convenience and luxury experiences.
              </p>
              <p>
                Every product in our collection is handpicked by our team of
                experts who share a passion for quality craftsmanship and
                innovative design. We partner with the world&apos;s most
                respected brands to bring you pieces that elevate your everyday
                life.
              </p>
              <p>
                Today, AURORA serves customers across the globe, delivering not
                just products, but a promise of excellence in every interaction.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4">
                  <div className="text-3xl sm:text-4xl font-black text-primary mb-1">50K+</div>
                  <div className="text-sm text-muted-foreground font-medium">Happy Customers</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl sm:text-4xl font-black text-primary mb-1">200+</div>
                  <div className="text-sm text-muted-foreground font-medium">Premium Brands</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl sm:text-4xl font-black text-primary mb-1">15K+</div>
                  <div className="text-sm text-muted-foreground font-medium">Products</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl sm:text-4xl font-black text-primary mb-1">30+</div>
                  <div className="text-sm text-muted-foreground font-medium">Countries</div>
                </div>
              </div>
            </div>
            {/* Decorative dot */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-20 blur-2xl"
              style={{ background: "oklch(0.8 0.18 90)" }}
            />
          </div>
        </div>
      </section>

      {/* ─── Mission & Vision ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="group bg-card rounded-2xl border border-border p-8 sm:p-10 hover:shadow-lg transition-all duration-300 hover:border-primary/30">
            <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To redefine the online shopping experience by offering a curated
              selection of premium products, seamless service, and an
              unwavering commitment to customer satisfaction. We believe
              everyone deserves access to quality without compromise.
            </p>
          </div>

          {/* Vision */}
          <div className="group bg-card rounded-2xl border border-border p-8 sm:p-10 hover:shadow-lg transition-all duration-300 hover:border-primary/30">
            <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become the world&apos;s most trusted premium e-commerce
              platform, setting new standards for quality, innovation, and
              customer experience. We envision a future where luxury is
              accessible, sustainable, and inspiring.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Our Values ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Our <span className="text-primary">Values</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The principles that guide everything we do at AURORA.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Uncompromising Quality",
              description:
                "Every product meets our rigorous quality standards. We never cut corners because you deserve the best.",
            },
            {
              icon: Zap,
              title: "Constant Innovation",
              description:
                "We stay ahead of trends and continuously improve our platform to deliver cutting-edge experiences.",
            },
            {
              icon: Heart,
              title: "Customer First",
              description:
                "Your satisfaction is our north star. We listen, adapt, and go above and beyond for every customer.",
            },
          ].map((value) => (
            <div
              key={value.title}
              className="group bg-card rounded-2xl border border-border p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:border-primary/30"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                <value.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Team Section ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The passionate people behind AURORA who make it all possible.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {[
            {
              name: "Sarah Chen",
              role: "CEO & Founder",
              gradient: "linear-gradient(135deg, oklch(0.8 0.18 90), oklch(0.7 0.15 60))",
            },
            {
              name: "Marcus Rivera",
              role: "Head of Design",
              gradient: "linear-gradient(135deg, oklch(0.7 0.15 60), oklch(0.6 0.12 30))",
            },
            {
              name: "Aisha Patel",
              role: "VP of Operations",
              gradient: "linear-gradient(135deg, oklch(0.75 0.1 200), oklch(0.65 0.15 250))",
            },
            {
              name: "James Wu",
              role: "CTO",
              gradient: "linear-gradient(135deg, oklch(0.7 0.12 300), oklch(0.6 0.1 330))",
            },
          ].map((member) => (
            <div
              key={member.name}
              className="group text-center"
            >
              <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 mb-4">
                <div
                  className="w-full h-full rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-lg"
                  style={{ background: member.gradient }}
                >
                  <Users className="w-10 h-10 sm:w-12 sm:h-12 text-white/80" />
                </div>
              </div>
              <h4 className="font-bold text-sm sm:text-base">{member.name}</h4>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Contact Info ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We&apos;d love to hear from you. Reach out to us anytime.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: Mail,
              label: "Email",
              value: "hello@aurora.shop",
              href: "mailto:hello@aurora.shop",
            },
            {
              icon: Phone,
              label: "Phone",
              value: "+1 (555) 123-4567",
              href: "tel:+15551234567",
            },
            {
              icon: MapPin,
              label: "Address",
              value: "123 Commerce St, New York, NY",
              href: "#",
            },
          ].map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="group bg-card rounded-2xl border border-border p-6 sm:p-8 text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 block"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <contact.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm mb-1">{contact.label}</h4>
              <p className="text-muted-foreground text-sm">{contact.value}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:py-20">
        <div
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.8 0.18 90 / 10%), oklch(0.7 0.15 60 / 10%))",
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(128,128,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4">
              Ready to Experience{" "}
              <span className="text-primary">AURORA</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Discover our curated collection of premium products and join
              thousands of satisfied customers.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all hover:scale-105 hover:shadow-lg shadow-primary/25"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
