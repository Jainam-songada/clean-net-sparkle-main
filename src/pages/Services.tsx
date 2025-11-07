import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import dailyCleaningImg from "@/assets/daily-cleaning.jpg";
import deepCleaningImg from "@/assets/deep-cleaning.jpg";
import kitchenCleaningImg from "@/assets/kitchen-cleaning.jpg";
import laundryServiceImg from "@/assets/laundry-service.jpg";

const Services = () => {
  const services = [
    {
      title: "Daily Cleaning",
      description: "Regular maintenance cleaning to keep your home fresh and tidy every day.",
      price: "Starting at ₹499/day",
      image: dailyCleaningImg,
      features: [
        "Dusting and wiping surfaces",
        "Vacuuming and mopping floors",
        "Kitchen counter cleaning",
        "Bathroom quick clean",
        "Trash removal",
      ],
    },
    {
      title: "Deep Cleaning",
      description: "Intensive cleaning that reaches every corner and eliminates stubborn dirt.",
      price: "Starting at ₹1,999/session",
      image: deepCleaningImg,
      features: [
        "Detailed scrubbing of all surfaces",
        "Inside appliances cleaning",
        "Window and door frame cleaning",
        "Ceiling and wall dusting",
        "Bathroom deep sanitization",
      ],
    },
    {
      title: "Kitchen Cleaning",
      description: "Specialized kitchen cleaning including appliances, cabinets, and countertops.",
      price: "Starting at ₹899/session",
      image: kitchenCleaningImg,
      features: [
        "Stovetop and oven cleaning",
        "Refrigerator interior/exterior",
        "Cabinet and drawer wiping",
        "Sink and faucet polishing",
        "Countertop sanitization",
      ],
    },
    {
      title: "Laundry Service",
      description: "Professional washing, drying, folding, and ironing of your clothes.",
      price: "Starting at ₹299/load",
      image: laundryServiceImg,
      features: [
        "Washing and drying",
        "Folding and organizing",
        "Ironing service",
        "Stain treatment",
        "Pickup and delivery",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our range of professional cleaning services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
                <p className="text-2xl font-bold text-primary mt-2">{service.price}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link to="/contact" className="w-full">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                    Book This Service
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-secondary/30 rounded-2xl p-8 md:p-12 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not Sure Which Service You Need?</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team can help you choose the perfect cleaning solution for your home. Contact us for a free consultation!
          </p>
          <Link to="/contact">
            <Button size="lg" className="font-semibold">
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
