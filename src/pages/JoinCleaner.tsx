import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, IndianRupee, Users, Award } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const JoinCleaner = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    area: "",
    experience: "",
    services: "",
    availability: "",
    references: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted! We'll contact you within 2-3 business days.");
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      area: "",
      experience: "",
      services: "",
      availability: "",
      references: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const benefits = [
    {
      icon: IndianRupee,
      title: "Competitive Earnings",
      description: "Earn ₹15,000 - ₹30,000 per month based on your schedule and assignments.",
    },
    {
      icon: Users,
      title: "Steady Clients",
      description: "We connect you with regular clients, ensuring consistent work and income.",
    },
    {
      icon: Award,
      title: "Training & Certification",
      description: "Free professional training and certification to enhance your skills.",
    },
    {
      icon: CheckCircle,
      title: "Flexible Hours",
      description: "Choose your working hours and manage your schedule with our app.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join CleanNet as a Cleaner</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Become part of our community and build a rewarding career with flexible hours and steady income.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <benefit.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Application Form */}
        <Card className="max-w-2xl mx-auto border-0 shadow-xl animate-fade-in-up">
          <CardHeader>
            <CardTitle className="text-2xl">Application Form</CardTitle>
            <CardDescription>
              Fill out the form below and we'll get back to you within 2-3 business days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="area">Preferred Working Area *</Label>
                <Input
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="e.g., Andheri, Bandra, Powai"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">Less than 1 year</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="services">Services You Can Provide</Label>
                <Textarea
                  id="services"
                  name="services"
                  value={formData.services}
                  onChange={handleChange}
                  placeholder="e.g., Daily cleaning, Deep cleaning, Kitchen cleaning, Laundry"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">Availability *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time (5-6 days/week)</SelectItem>
                    <SelectItem value="part-time">Part-time (2-3 days/week)</SelectItem>
                    <SelectItem value="weekends">Weekends only</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="references">References (Optional)</Label>
                <Textarea
                  id="references"
                  name="references"
                  value={formData.references}
                  onChange={handleChange}
                  placeholder="Previous employers or clients who can provide a reference"
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg"
                size="lg"
              >
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Process Section */}
        <div className="mt-16 max-w-4xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Apply Online",
                description: "Fill out the application form with your details and experience.",
              },
              {
                step: "2",
                title: "Verification & Training",
                description: "We'll verify your documents and provide professional training.",
              },
              {
                step: "3",
                title: "Start Earning",
                description: "Get matched with clients and start earning on your schedule.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinCleaner;
