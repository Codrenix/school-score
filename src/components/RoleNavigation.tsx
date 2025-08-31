import { useState } from "react";
import { GraduationCap, Users, BookOpen, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const roles = [
  {
    id: "landing",
    title: "Home",
    icon: GraduationCap,
    description: "Landing page"
  },
  {
    id: "admin", 
    title: "School Admin",
    icon: Users,
    description: "Manage classes, teachers, and system overview"
  },
  {
    id: "teacher",
    title: "Teacher",
    icon: BookOpen, 
    description: "Create tests, manage students, and review results"
  },
  {
    id: "student",
    title: "Student",
    icon: User,
    description: "Take tests, view results, and track progress"
  }
];

interface RoleNavigationProps {
  currentRole: string;
  onRoleChange: (role: string) => void;
}

export function RoleNavigation({ currentRole, onRoleChange }: RoleNavigationProps) {
  return (
    <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-2 sm:px-4 py-2 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            <span className="text-sm sm:text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              <span className="hidden sm:inline">ClassScore Sync</span>
              <span className="sm:hidden">CS</span>
            </span>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            {roles.map((role) => (
              <Button
                key={role.id}
                variant={currentRole === role.id ? "default" : "outline"}
                size="sm"
                onClick={() => onRoleChange(role.id)}
                className="flex items-center gap-1 sm:gap-2 whitespace-nowrap text-xs sm:text-sm"
              >
                <role.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline sm:inline">{role.title}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function RoleSelector({ onRoleSelect }: { onRoleSelect: (role: string) => void }) {
  return (
    <div className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Role</h2>
          <p className="text-xl text-muted-foreground">
            Explore different dashboards and features for each user type
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {roles.slice(1).map((role) => (
            <Card 
              key={role.id}
              className="p-6 text-center shadow-soft hover:shadow-medium transition-smooth cursor-pointer group"
              onClick={() => onRoleSelect(role.id)}
            >
              <role.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-bounce" />
              <h3 className="font-semibold mb-2 text-lg">{role.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{role.description}</p>
              <Button className="w-full">
                View Dashboard
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}