import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo via-brand-blue to-brand-purple opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Content */}
          <div className="animate-fade-in space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold">
              Ready to <span className="gradient-text-accent">Rise</span> with
              Airis?
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Let's build something extraordinary together. Turn your vision into
              a scalable digital reality.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <a href="mailto:dhurvrath@gmail.com">
                <Button className="btn-hero text-lg px-10 py-6 group">
                  <Calendar className="mr-2 group-hover:rotate-12 transition-transform" />
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>

            {/* Contact Email */}
            <p className="text-muted-foreground">
              Or email us directly at{" "}
              <a
                href="mailto:dhurvrath@gmail.com"
                className="text-primary font-medium hover:underline"
              >
                dhurvrath@gmail.com
              </a>
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 flex justify-center gap-4 flex-wrap">
            {["Startup Founders", "Marketing Leaders", "Enterprise Teams"].map(
              (label, i) => (
                <div
                  key={label}
                  className="glass-panel px-6 py-3 rounded-full text-sm font-medium animate-scale-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {label}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
