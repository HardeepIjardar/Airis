import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Airis helped us scale from zero to thousands of users in just months — their blend of AI and creativity is unmatched.",
      author: "Sarah Chen",
      role: "CEO, TechStartup Inc",
      rating: 5,
    },
    {
      quote:
        "The team at Airis transformed our digital presence. ROI increased 200% within the first quarter of working together.",
      author: "Michael Rodriguez",
      role: "Marketing Director, GrowthCo",
      rating: 5,
    },
    {
      quote:
        "Professional, innovative, and results-driven. Airis delivered our MVP ahead of schedule and under budget.",
      author: "Emily Thompson",
      role: "Founder, InnovateLabs",
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Trusted by <span className="gradient-text">Innovators</span> &
              Visionaries
            </h2>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative">
            <Card className="card-elegant p-12 glass-panel text-center">
              {/* Quote Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-indigo to-brand-purple mb-8">
                <Quote className="w-8 h-8 text-white" />
              </div>

              {/* Testimonial Content */}
              <div
                key={activeIndex}
                className="animate-fade-in"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-brand-glow text-brand-glow"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                {/* Author */}
                <div>
                  <p className="font-heading font-bold text-lg">
                    {testimonials[activeIndex].author}
                  </p>
                  <p className="text-muted-foreground">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </Card>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
