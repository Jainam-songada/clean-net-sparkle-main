import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Users, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Community First",
      description: "We believe in empowering local cleaners and building strong community connections.",
    },
    {
      icon: Target,
      title: "Quality Commitment",
      description: "Every service is delivered with attention to detail and professional excellence.",
    },
    {
      icon: Users,
      title: "Trust & Transparency",
      description: "All our cleaners are verified, trained, and committed to your satisfaction.",
    },
    {
      icon: Award,
      title: "Continuous Improvement",
      description: "We constantly innovate to provide better services and opportunities for everyone.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About CleanNet</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building a cleaner future by empowering communities, one home at a time.
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in-up">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  CleanNet was born from a simple observation: finding reliable, trustworthy cleaning services was
                  difficult, and skilled cleaners struggled to find steady work with fair compensation.
                </p>
                <p>
                  In 2023, we set out to bridge this gap by creating a platform that benefits both customers and
                  cleaners. We started in Mumbai with just 10 cleaners and a vision to transform the cleaning industry
                  into a profession that's respected, well-compensated, and accessible.
                </p>
                <p>
                  Today, CleanNet connects hundreds of verified cleaners with thousands of satisfied customers across
                  multiple cities. Our platform ensures fair wages, professional training, and steady work for cleaners
                  while providing customers with reliable, high-quality cleaning services they can trust.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="border-0 shadow-xl animate-fade-in-up">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                To provide exceptional cleaning services while creating sustainable employment opportunities for local
                cleaners. We're committed to making professional cleaning accessible to every home while ensuring fair
                compensation and respect for our cleaning professionals.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-primary">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                A future where every cleaner is professionally trained, fairly compensated, and respected for their
                work, and where every family has access to reliable, high-quality cleaning services that make their
                lives easier and their homes healthier.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Stats */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Verified Cleaners</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5,000+</div>
              <div className="text-primary-foreground/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50,000+</div>
              <div className="text-primary-foreground/80">Services Completed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">4.9★</div>
              <div className="text-primary-foreground/80">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-16 text-center max-w-3xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-6">Join Our Growing Community</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Whether you're looking for reliable cleaning services or want to build a career as a professional cleaner,
            CleanNet is here to support you every step of the way.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
