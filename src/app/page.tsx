"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import AboutFeature from '@/components/sections/about/AboutFeature';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, BookOpen, Briefcase, Building, Compass, DollarSign, Globe, Handshake, Leaf, Mail, MessageSquare, Plane, Star, Trophy, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Services", id: "about" },
            { name: "Portfolio", id: "feature" },
            { name: "Pricing", id: "pricing" },
            { name: "About", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="AeroDesign"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Designing the Future of Aviation"
          description="We create world-class airport terminals and infrastructure that seamlessly blend functionality, sustainability, and passenger experience."
          tag="Expert Airport Design"
          tagIcon={Plane}
          buttons={[
            { text: "View Portfolio", href: "feature" },
            { text: "Get Quote", href: "contact" }
          ]}
          imageSrc="https://pixabay.com/get/geaf1bf51069baa43a8a6011dd2db62afb9b6186310eae46e90104714650f962caa6b3efe0a66c4f04b36da2edd4fcd389cfe353e81fca9218a0e27f8ebceae3d_1280.jpg"
          imageAlt="Modern airport terminal design"
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <AboutFeature
          title="We are pioneers in aviation architecture, transforming airports into gateways that inspire and connect the world through innovative design solutions."
          features={[
            {
              icon: Building,
              title: "Terminal Design Excellence",
              description: "Creating efficient, beautiful terminals that enhance passenger flow and operational efficiency while reflecting local culture and identity."
            },
            {
              icon: Users,
              title: "Passenger-Centric Approach",
              description: "Designing spaces that prioritize comfort, wayfinding, and accessibility to create seamless travel experiences for millions of passengers."
            },
            {
              icon: Leaf,
              title: "Sustainable Solutions",
              description: "Implementing green building practices and energy-efficient systems that reduce environmental impact while maintaining operational excellence."
            },
            {
              icon: Zap,
              title: "Smart Technology Integration",
              description: "Incorporating cutting-edge technology and automation to optimize operations, security, and passenger services in modern airport environments."
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardThree
          title="Our Airport Design Services"
          description="Comprehensive design solutions for modern aviation infrastructure"
          tag="Services"
          tagIcon={Briefcase}
          features={[
            {
              id: "01",
              title: "Master Planning",
              description: "Strategic long-term development plans that optimize land use, capacity growth, and operational efficiency for airports of all sizes.",
              imageSrc: "https://pixabay.com/get/g1e5a86592da679492a28e15df801a4ebce71ef31ddff81590dfa017ec3b82fecbb4333503240fa7e776bdcdc423a23869ef7116d80c95806590277343327f908_1280.jpg",
              imageAlt: "Airport master planning blueprints"
            },
            {
              id: "02",
              title: "Terminal Architecture",
              description: "Innovative terminal designs that balance aesthetic appeal with functional requirements, creating memorable passenger experiences.",
              imageSrc: "https://pixabay.com/get/g5391311cd601f2a1eb6f0f6a5f7097921615bcd34a3df52b10b8f15657af574c3754beb67de5098988643d080d690e9d8a6bbaf0526de1a8fcdd3e50408cb5b0_1280.jpg",
              imageAlt: "Modern airport terminal interior"
            },
            {
              id: "03",
              title: "Runway & Airfield Design",
              description: "Precision engineering of runways, taxiways, and airfield infrastructure to ensure safe and efficient aircraft operations.",
              imageSrc: "https://pixabay.com/get/gadd190450758409de93efd64967e42c85e9d0c6d807265d7a86973875a209666815ca419739cbe6a507d670a9955155e6293da1dda7bc35809eb278039fce10d_1280.jpg",
              imageAlt: "Airport runway design aerial view"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Design Packages"
          description="Choose the perfect design package for your airport project"
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "consultation",
              badge: "Starting Point",
              badgeIcon: Compass,
              price: "$25,000",
              subtitle: "Perfect for initial project assessment",
              buttons: [
                { text: "Get Started", href: "contact" },
                { text: "Learn More", href: "about" }
              ],
              features: [
                "Site analysis and feasibility study",
                "Preliminary design concepts",
                "Regulatory compliance review",
                "Cost estimation report"
              ]
            },
            {
              id: "full-design",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$150,000",
              subtitle: "Complete design solution for major projects",
              buttons: [
                { text: "Start Project", href: "contact" },
                { text: "View Portfolio", href: "feature" }
              ],
              features: [
                "Full architectural design package",
                "3D visualization and renderings",
                "Construction documentation",
                "Project management support",
                "Sustainability certification guidance"
              ]
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardThree
          title="Our Impact in Numbers"
          description="Measurable results from our airport design expertise"
          tag="Achievements"
          tagIcon={Trophy}
          metrics={[
            {
              id: "1",
              icon: Building,
              title: "Airports Designed",
              value: "85+"
            },
            {
              id: "2",
              icon: Users,
              title: "Passengers Served",
              value: "500M+"
            },
            {
              id: "3",
              icon: Globe,
              title: "Countries",
              value: "35"
            },
            {
              id: "4",
              icon: Award,
              title: "Design Awards",
              value: "42"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardThree
          title="What Our Clients Say"
          description="Feedback from airport authorities and aviation partners worldwide"
          tag="Testimonials"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              handle: "@sarahmitchell_ceo",
              testimonial: "AeroDesign transformed our vision into reality. Their innovative terminal design increased passenger satisfaction by 40% while reducing operational costs.",
              imageSrc: "https://pixabay.com/get/gc6f80aae8b7fb150fa0c6967d9551a1eaa5accecd112885985ec950f6cf5e845326d9fd00f64f42022c32cb06d2f4fa7cb095b18f02754e9f96b171f80813cb8_1280.jpg",
              imageAlt: "Sarah Mitchell portrait"
            },
            {
              id: "2",
              name: "Carlos Rodriguez",
              handle: "@carlos_aviation",
              testimonial: "The master planning expertise was exceptional. They delivered a 20-year growth plan that perfectly balances expansion needs with environmental sustainability.",
              imageSrc: "https://pixabay.com/get/g27c1fe25d5763977a59ccc41b9470e498459db1353ac4d7b6432911aa30bda99d4bac01423d58188ee0526604b121e3872c9a03cd4926bb3abdcd2806f26862d_1280.jpg",
              imageAlt: "Carlos Rodriguez portrait"
            },
            {
              id: "3",
              name: "Emma Thompson",
              handle: "@emma_airports",
              testimonial: "Outstanding attention to detail and passenger experience. The new terminal design has become a landmark and significantly improved our airport's reputation.",
              imageSrc: "https://pixabay.com/get/g5f30e0cd3f770b6ab15b1d80763240436f2892515f67f9d044ac04cc57ad23879d9e9f8fbced92942aeb756abde16baa47a7f3ebe41dfa7efa1748e247dddfb8_1280.jpg",
              imageAlt: "Emma Thompson portrait"
            },
            {
              id: "4",
              name: "David Chen",
              handle: "@dchen_aviation",
              testimonial: "Their runway design expertise is unmatched. Safety, efficiency, and future-proofing were perfectly balanced in the final solution.",
              imageSrc: "https://pixabay.com/get/gf3d83e0f09047dac807f3672434880eee591fad39f422eec00da7104a001ced5e2afb3291e78c257a5988abc52a6476c5333c08f3182d27d887387f7afc80738_1280.jpg",
              imageAlt: "David Chen portrait"
            },
            {
              id: "5",
              name: "Lisa Park",
              handle: "@lisapark_ops",
              testimonial: "Working with AeroDesign was seamless from concept to completion. Their technical knowledge and creative vision exceeded all expectations.",
              imageSrc: "https://pixabay.com/get/g544a982b983e6796d74b52cb113047e1430c0f6bf3a84ba9fef2d8f080f8f78a468a38f8a594c086416fd87cd25121f3be104dc1f88a4223cd159e760e8379b4_1280.jpg",
              imageAlt: "Lisa Park portrait"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofTwo
          title="Trusted by Leading Aviation Organizations"
          description="We partner with airports, airlines, and government agencies worldwide"
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            "https://pixabay.com/get/g75a7598200e13967d24114f6c5a786f089dc12c1eb3956fda40a137a8f5b4fc38f6abe2857346f2017461d65f1362f99b01dbf09e2c0d7999423c8fd07032b9e_1280.jpg",
            "https://pixabay.com/get/gb80388b83e177fe6e3d46129ad129375454f814740d2703d5ba80c344288371836eb8cd1e6cecd932354c5864924d6c43172002290dfbe304ebb407562f5dece_1280.jpg",
            "https://pixabay.com/get/g8e3a4733f0826a3584832233f267f64d0873b51b0975bb5d6300bf778c7ca6a048f758fe3bd5de36cf69d56946c39614c847a71e38100604b1980cf4086c36a2_1280.jpg",
            "https://pixabay.com/get/gc21eeaeddf2b03b77b3af806758d9a0298221fe11ab73284b8f3ec2bfcf8c5edcba10aa34fface8d60da28d19bf4bd9582ef1de50192b8ca93e7517f16e258a8_1280.jpg",
            "https://pixabay.com/get/g0a6f258c9d05a2a6dd4183e83899c25659b6da60160e44a49bf9488dc72148b9a3edd1d212da36bfd88e1ee0d1ca86b40193a1e22582565bb2869e7905d6128d_1280.jpg",
            "https://pixabay.com/get/g3a359c9ce80266172471c28d606bafc10bff9feb83e86be3ff13cff031c74882c87d1cc99b22dba24a05c8982374213d4d9400703297e2f2b90513dd3bd19491_1280.jpg",
            "https://pixabay.com/get/g3d7f61b69dd1aea2109bb388b2d0351bc423bd9dfd62d2e196b836f90b70722b047e63c50350419cca12c9fd38168bb97db46f06a82b6d6e8b2029c6e12a1cbe_1280.jpg"
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our airport design services"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "What types of airport projects do you handle?",
              content: "We work on all scales of aviation infrastructure, from small regional airports to major international hubs. Our services include new airport construction, terminal expansions, runway design, and complete airport modernization projects."
            },
            {
              id: "2",
              title: "How long does a typical airport design project take?",
              content: "Project timelines vary based on scope and complexity. A terminal design typically takes 8-18 months, while complete airport master planning can take 12-24 months. We provide detailed project schedules during the initial consultation phase."
            },
            {
              id: "3",
              title: "Do you handle international projects?",
              content: "Yes, we have extensive experience working internationally across 35 countries. Our team understands local regulations, cultural considerations, and climate requirements for airports worldwide."
            },
            {
              id: "4",
              title: "What sustainability features do you incorporate?",
              content: "We integrate LEED-certified green building practices, energy-efficient lighting and HVAC systems, rainwater harvesting, solar panels, and sustainable materials. Our designs aim to reduce environmental impact while maintaining operational excellence."
            }
          ]}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardTwo
          title="Latest Insights"
          description="Stay updated with trends and innovations in airport design"
          tag="Blog"
          tagIcon={BookOpen}
          blogs={[
            {
              id: "1",
              tags: ["Design", "Innovation", "Sustainability"],
              title: "The Future of Airport Terminal Design",
              excerpt: "Exploring how biophilic design, smart technology, and passenger wellness are shaping the next generation of airport terminals.",
              imageSrc: "https://pixabay.com/get/ge9f97027b90005c678246defbeb660b0be6bef47bb8136cb89a158449c576c982f16e7a7443d2b09fadb58cacb4a8e6040abbba51f5776c8b7549e1f76bc9ce1_1280.jpg",
              imageAlt: "Modern airport terminal design trends",
              authorName: "Michael Thompson",
              date: "15 Dec 2024"
            },
            {
              id: "2",
              tags: ["Technology", "Future", "Innovation"],
              title: "Smart Airport Technologies Transforming Travel",
              excerpt: "Discover the latest technological innovations that are revolutionizing airport operations and passenger experiences.",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Airport technology innovations",
              authorName: "Jennifer Wong",
              date: "10 Dec 2024"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get in Touch"
          title="Ready to Transform Your Airport?"
          description="Contact us today to discuss your airport design project and discover how we can help you create world-class aviation infrastructure."
          tagIcon={Mail}
          imageSrc="https://pixabay.com/get/gfb2bad4769f796f0c333249797c6746417c4d48ae3b22ec916ebf59de9bbe9e806f173ab42b078cf68aedc0914cac9d2ae79fda995de44d0151d5655b29416a3_1280.jpg"
          imageAlt="Modern architecture office workspace"
          mediaPosition="right"
          inputPlaceholder="Your email address"
          buttonText="Start Project"
          termsText="By submitting your email, you agree to receive project updates and design insights from our team."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                { label: "Master Planning", href: "feature" },
                { label: "Terminal Design", href: "feature" },
                { label: "Runway Design", href: "feature" },
                { label: "Sustainability Consulting", href: "about" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Portfolio", href: "feature" },
                { label: "Awards", href: "metric" },
                { label: "Careers", href: "contact" }
              ]
            },
            {
              title: "Resources",
              items: [
                { label: "Case Studies", href: "testimonial" },
                { label: "Blog", href: "blog" },
                { label: "FAQ", href: "faq" },
                { label: "Contact", href: "contact" }
              ]
            }
          ]}
          brandName="AeroDesign"
          copyrightText="© 2025 | AeroDesign Studios"
        />
      </div>
    </ThemeProvider>
  );
}