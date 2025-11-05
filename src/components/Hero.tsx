import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40 md:pt-48 lg:pt-56"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground}
          alt="AI Technology Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[hsl(0,0%,8%)]/80" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-brand-glow rounded-full animate-particle-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-10 animate-fade-in">

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.3] md:leading-[1.2] text-white tracking-tight">
            <span className="block">Airis Digital Solutions —<span className="text-secondary"> AiRise</span></span>
            <span className="block mt-3 md:mt-4">Focus like an Iris. Build. Grow.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed -mt-2 md:-mt-3 -mb-2 md:-mb-3">
            Premium digital services for businesses: IT, websites, applications,
            AI models, video and advertising, and full-funnel digital & social
            marketing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 md:pt-4">
            <Button
              onClick={() => scrollToSection("#contact")}
              className="btn-hero group"
            >
              Get Started
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection("#portfolio")}
              className="btn-secondary"
            >
              Explore Our Work
            </Button>
          </div>

          {/* Themed Chips */}
          <div className="flex items-center justify-center gap-6 pt-8 md:pt-10">
            {["IT", "AI Models", "Digital Marketing"].map((label, i) => (
              <div
                key={label}
                className="px-6 py-3 rounded-2xl animate-float hover-lift bg-white/10 border border-white/10 backdrop-blur-md shadow-sm"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <span className="font-medium text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
