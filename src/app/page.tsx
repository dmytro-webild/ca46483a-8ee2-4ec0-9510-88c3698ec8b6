"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Coffee } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "About", id: "#about" },
              { name: "Menu", id: "#menu" },
              { name: "Experience", id: "#experience" },
              { name: "Contact", id: "#contact" },
            ]}
            brandName="Nostalgia Coffee"
          />
        </div>

        <div id="hero" data-section="hero">
            <HeroSplitDualMedia
            background={{ variant: "gradient-bars" }}
            title="Timeless Brews in Every Cup"
            description="Experience the rich heritage of handcrafted coffee in an atmosphere designed for connection."
            tag="Since 1988"
            mediaItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/energy-coffee-seed-food-aroma_1172-470.jpg", imageAlt: "Coffee beans" },
              { imageSrc: "http://img.b2bpic.net/free-photo/bar-concept-with-barman-putting-milk-coffee_23-2147798051.jpg", imageAlt: "Pour over coffee" }
            ]}
            mediaAnimation="slide-up"
            rating={5}
            ratingText="Loved by local coffee lovers"
          />
        </div>

        <div id="about" data-section="about">
            <TestimonialAboutCard
            useInvertedBackground={false}
            tag="Our Story"
            title="A Legacy of Coffee"
            description="Nostalgia Coffee was born from a passion for tradition and the simple joy of a perfectly roasted bean."
            subdescription="We source sustainably and roast in small batches to ensure quality."
            imageSrc="http://img.b2bpic.net/free-photo/autumn-composition_23-2147709550.jpg"
            mediaAnimation="opacity"
            icon={Coffee}
          />
        </div>

        <div id="menu" data-section="menu">
            <ProductCardFour
            animationType="slide-up"
            textboxLayout="split"
            gridVariant="uniform-all-items-equal"
            useInvertedBackground={false}
            products={[
              { id: "1", name: "Midnight Roast", price: "$18", variant: "Dark", imageSrc: "http://img.b2bpic.net/free-photo/black-coffee-bag-mockup_187299-47334.jpg" },
              { id: "2", name: "Morning Bloom", price: "$16", variant: "Medium", imageSrc: "http://img.b2bpic.net/free-photo/closeup-roasted-coffee-beans-lights-with-blurred-edges_181624-14430.jpg" },
              { id: "3", name: "Golden Honey", price: "$19", variant: "Light", imageSrc: "http://img.b2bpic.net/free-photo/blank-white-box-white-background_9975-134301.jpg" }
            ]}
            title="Our Signature Blends"
            description="Handpicked selections from the world's finest origins."
          />
        </div>

        <div id="experience" data-section="experience">
            <FeatureCardTwentyEight
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            features={[
              { id: "f1", title: "Fresh Roast", subtitle: "Weekly", category: "Quality", value: "100%" },
              { id: "f2", title: "Organic Beans", subtitle: "Sourced", category: "Sourcing", value: "95%" }
            ]}
            title="Why Nostalgia?"
            description="We go beyond just serving coffee—we craft moments."
          />
        </div>

        <div id="metrics" data-section="metrics">
            <MetricCardSeven
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            metrics={[
              { id: "m1", value: "50K+", title: "Cups Served", items: ["Happy clients", "Morning routines"] },
              { id: "m2", value: "12", title: "Years Active", items: ["Community support", "Local trust"] }
            ]}
            title="By The Numbers"
            description="Shared moments of coffee delight."
          />
        </div>

        <div id="testimonials" data-section="testimonials">
            <TestimonialCardTen
            textboxLayout="split"
            useInvertedBackground={false}
            testimonials={[
              { id: "t1", title: "Great Vibe", quote: "The best coffee in town.", name: "Anna P.", role: "Designer", imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-business-executive-with-arms-crossed_1170-1133.jpg" },
              { id: "t2", title: "My Daily Go-to", quote: "Consistently excellent flavor.", name: "Mark D.", role: "Teacher", imageSrc: "http://img.b2bpic.net/free-photo/nice-female-barista-making-raf-coffee-smiling-cheerfully-looking-happy_176420-7876.jpg" }
            ]}
            title="Community Voices"
            description="What our patrons say about us."
          />
        </div>

        <div id="faq" data-section="faq">
            <FaqSplitText
            useInvertedBackground={false}
            faqs={[
              { id: "q1", title: "Do you offer subscriptions?", content: "Yes, monthly delivery available." },
              { id: "q2", title: "Is the coffee fair-trade?", content: "100% ethically sourced." }
            ]}
            sideTitle="Common Questions"
            faqsAnimation="slide-up"
          />
        </div>

        <div id="contact" data-section="contact">
            <ContactSplit
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            tag="Stay Connected"
            title="Join Our Newsletter"
            description="Get exclusive updates on new roasts."
            imageSrc="http://img.b2bpic.net/free-photo/bottle-milk-with-coffee_23-2150734416.jpg"
            mediaAnimation="slide-up"
          />
        </div>

        <div id="footer" data-section="footer">
            <FooterBase
            columns={[
              {
                title: "Cafe",                items: [
                  { label: "About", href: "#about" },
                  { label: "Menu", href: "#menu" }
                ]
              },
              {
                title: "Support",                items: [
                  { label: "Contact", href: "#contact" },
                  { label: "Privacy", href: "#" }
                ]
              }
            ]}
            logoText="Nostalgia Coffee"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
