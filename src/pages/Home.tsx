import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield, Clock, Star } from "lucide-react";
import heroImage from "@/assets/hero-cleaning.jpg";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Verified Cleaners",
      description: "All our cleaners are background-checked and certified professionals.",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Book services at your convenience with easy rescheduling options.",
    },
    {
      icon: CheckCircle,
      title: "Quality Assured",
      description: "100% satisfaction guarantee or we'll make it right.",
    },
    {
      icon: Star,
      title: "Trusted by Thousands",
      description: "Join our community of satisfied customers across the city.",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      text: "CleanNet has been a lifesaver! The cleaner is punctual, professional, and my home has never looked better.",
      rating: 5,
    },
    {
      name: "Raj Patel",
      location: "Pune",
      text: "I love how easy it is to book and reschedule. The service quality is consistently excellent.",
      rating: 5,
    },
    {
      name: "Anita Desai",
      location: "Mumbai",
      text: "Finally found a cleaning service I can trust. The background verification gives me peace of mind.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 122, 255, 0.8), rgba(0, 122, 255, 0.6)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Spotless Homes,
            <br />
            Happy Lives
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Professional cleaning services with verified, trusted cleaners. Book in seconds, relax in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-8">
                Book Now
              </Button>
            </Link>
            <Link to="/plans">
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20 font-semibold text-lg px-8">
                View Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            Why Choose CleanNet?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About CleanNet</h2>
            <p className="text-lg text-muted-foreground mb-6">
              CleanNet is more than just a cleaning service. We're a community-driven platform that empowers local
              cleaners while providing customers with reliable, professional cleaning solutions.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our mission is to make quality cleaning services accessible to everyone while creating sustainable
              employment opportunities for skilled professionals in your neighborhood.
            </p>
            <Link to="/about">
              <Button variant="outline" className="font-semibold">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for a Spotless Home?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of satisfied customers. Book your first cleaning service today!
          </p>
          <Link to="/services">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-8">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
