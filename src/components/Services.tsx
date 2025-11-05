import { Rocket, Palette, TrendingUp, Database, Megaphone, Bot, Layers, Target, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      category: "IT & Engineering",
      icon: Rocket,
      color: "bg-secondary",
      items: [
        { icon: Database, text: "IT Consulting & Managed Services" },
        { icon: Layers, text: "Website & Application Development" },
        { icon: Bot, text: "Custom AI Models & Automations" },
      ],
    },
    {
      category: "Creative & Media",
      icon: Palette,
      color: "bg-primary",
      items: [
        { icon: Megaphone, text: "Advertisement & Campaign Production" },
        { icon: TrendingUp, text: "Video Shoot & Movie Making Support" },
        { icon: Target, text: "Brand Identity & Creative Strategy" },
      ],
    },
    {
      category: "Marketing & Growth",
      icon: TrendingUp,
      color: "bg-accent",
      items: [
        { icon: BarChart3, text: "Digital Marketing & Analytics" },
        { icon: Megaphone, text: "Social Media Marketing" },
        { icon: Target, text: "Performance & ROI Optimization" },
      ],
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Our <span className="text-secondary">Core Expertise</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Premium digital services for businesses — from IT and engineering to
              AI, media, and growth marketing.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={service.category}
                className="card-elegant p-8 glass-panel group animate-scale-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Category Header */}
                <div className="mb-8">
                  <div
                    className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-4 group-hover:animate-glow-pulse`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold">
                    {service.category}
                  </h3>
                </div>

                {/* Service Items */}
                <ul className="space-y-4">
                  {service.items.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-3 group/item"
                    >
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary/10 transition-colors">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground leading-relaxed pt-1">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
