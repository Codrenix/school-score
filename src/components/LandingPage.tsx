import { GraduationCap, Users, BookOpen, BarChart3, CheckCircle, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-education.jpg";

const features = [
  {
    icon: Users,
    title: "Multi-Role Management",
    description: "Complete system for Schools, Teachers, and Students with dedicated dashboards"
  },
  {
    icon: BookOpen,
    title: "Smart Test Creation",
    description: "Create MCQ and subjective tests with automatic grading and time limits"
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Detailed performance reports and insights for better learning outcomes"
  },
  {
    icon: CheckCircle,
    title: "Auto Evaluation",
    description: "Automatic grading for MCQs and structured evaluation for subjective answers"
  },
  {
    icon: Clock,
    title: "Time Management",
    description: "Built-in timers and scheduling for seamless test administration"
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Enterprise-grade security with role-based access control"
  }
];

const roles = [
  {
    title: "School Admin",
    icon: "🏫",
    features: ["Manage all classes and teachers", "View comprehensive reports", "System-wide oversight"]
  },
  {
    title: "Teacher",
    icon: "👨‍🏫",
    features: ["Create and manage tests", "Evaluate student performance", "Publish results"]
  },
  {
    title: "Student",
    icon: "🎓",
    features: ["Take online tests", "View results instantly", "Track progress over time"]
  }
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ClassScore Sync
            </span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Login</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Transform Your School's
              <span className="block bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                Test Management
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Complete digital solution for creating, managing, and evaluating tests with 
              powerful analytics for schools, teachers, and students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 shadow-strong">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 bg-white/10 border-white/30 text-white hover:bg-white/20">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive features designed to streamline your educational testing process
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-smooth group">
                <CardContent className="p-0">
                  <feature.icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-bounce" />
                  <h3 className="font-semibold mb-2 text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role-based Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Every Role</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tailored experiences for administrators, teachers, and students
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <Card key={index} className="p-8 text-center shadow-soft hover:shadow-medium transition-smooth">
                <CardContent className="p-0">
                  <div className="text-4xl mb-4">{role.icon}</div>
                  <h3 className="font-semibold mb-4 text-xl">{role.title}</h3>
                  <ul className="space-y-2">
                    {role.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-muted-foreground flex items-center justify-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of schools already using ClassScore Sync to improve their testing process
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4 shadow-strong">
            Start Your Free Trial
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-semibold">ClassScore Sync</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 ClassScore Sync. Transforming education through technology.
          </p>
        </div>
      </footer>
    </div>
  );
}