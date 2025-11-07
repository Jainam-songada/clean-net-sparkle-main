import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Star } from "lucide-react";

const Plans = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹2,499",
      period: "/month",
      description: "Perfect for small apartments and light cleaning needs",
      features: [
        "2 visits per week",
        "2 hours per visit",
        "Daily cleaning services",
        "Basic supplies included",
        "One cleaner assigned",
      ],
      popular: false,
    },
    {
      name: "Standard",
      price: "₹3,499",
      period: "/month",
      description: "Ideal for medium-sized homes with regular maintenance",
      features: [
        "3 visits per week",
        "3 hours per visit",
        "Daily + kitchen cleaning",
        "Premium supplies included",
        "One dedicated cleaner",
        "Flexible scheduling",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "₹4,499",
      period: "/month",
      description: "Complete care for large homes and busy families",
      features: [
        "5 visits per week",
        "4 hours per visit",
        "All cleaning services",
        "Premium supplies + equipment",
        "Two cleaners assigned",
        "Priority scheduling",
        "Monthly deep cleaning",
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Flexible Plans for Every Home</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose a plan that fits your lifestyle and budget. All plans include verified cleaners and satisfaction guarantee.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up ${
                plan.popular ? "ring-2 ring-primary" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link to="/contact" className="w-full">
                  <Button
                    className={`w-full font-semibold ${
                      plan.popular
                        ? "bg-accent text-accent-foreground hover:bg-accent/90"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    Choose {plan.name}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Custom Plans Available</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Need something different? We can create a custom plan tailored to your specific requirements and schedule.
              </p>
              <Link to="/contact">
                <Button variant="outline" className="font-semibold">
                  Request Custom Plan
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>One-Time Services</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Not ready for a monthly plan? Book individual services on-demand whenever you need them.
              </p>
              <Link to="/services">
                <Button variant="outline" className="font-semibold">
                  View Services
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Can I change my plan later?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yes! You can upgrade, downgrade, or cancel your plan anytime with 7 days notice.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">What if I'm not satisfied?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We offer a 100% satisfaction guarantee. If you're not happy with the service, we'll make it right or provide a full refund.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Are the cleaners verified?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Absolutely! All our cleaners undergo thorough background checks, training, and certification before joining CleanNet.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
