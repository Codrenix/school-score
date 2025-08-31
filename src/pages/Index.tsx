import { useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { AdminDashboard } from "@/components/AdminDashboard";
import { TeacherDashboard } from "@/components/TeacherDashboard";
import { StudentDashboard } from "@/components/StudentDashboard";
import { RoleNavigation, RoleSelector } from "@/components/RoleNavigation";
// ADDED: simple demo auth
import AuthPanel from "@/components/AuthPanel";
import { getTests } from "@/lib/api";


const Index = () => {
  const [auth, setAuth] = useState<{ token: string; user: { id: string; name: string; role: string } } | null>(null);

  const [currentRole, setCurrentRole] = useState("landing");

  const renderContent = () => {
    switch (currentRole) {
      case "admin":
        return <AdminDashboard />;
      case "teacher":
        return <TeacherDashboard />;
      case "student":
        return <StudentDashboard />;
      default:
        return (
          <>
            <LandingPage />
            <RoleSelector onRoleSelect={setCurrentRole} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleNavigation currentRole={currentRole} onRoleChange={setCurrentRole} />
      {renderContent()}
    </div>
  );
};

export default Index;
