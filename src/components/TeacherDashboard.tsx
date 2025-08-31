import { BookOpen, Users, Clock, CheckCircle, Plus, Eye, Edit, Trash2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const teacherStats = [
  { title: "My Students", value: "42", icon: Users, color: "text-primary" },
  { title: "Active Tests", value: "8", icon: BookOpen, color: "text-success" },
  { title: "Pending Reviews", value: "15", icon: Clock, color: "text-warning" },
  { title: "Completed Tests", value: "67", icon: CheckCircle, color: "text-info" }
];

const activeTests = [
  {
    title: "Mathematics Quiz - Chapter 5",
    type: "MCQ",
    students: 38,
    completed: 24,
    timeLimit: "30 min",
    status: "Active",
    created: "2024-01-15"
  },
  {
    title: "Science Theory Test",
    type: "Subjective", 
    students: 42,
    completed: 12,
    timeLimit: "60 min",
    status: "Active",
    created: "2024-01-14"
  },
  {
    title: "English Grammar Assessment",
    type: "Mixed",
    students: 40,
    completed: 40,
    timeLimit: "45 min",
    status: "Completed",
    created: "2024-01-10"
  }
];

const pendingReviews = [
  { student: "Aarav Sharma", test: "Science Theory Test", submitted: "2 hours ago", type: "Subjective" },
  { student: "Priya Patel", test: "Mathematics Quiz", submitted: "4 hours ago", type: "Mixed" },
  { student: "Rohit Kumar", test: "English Assessment", submitted: "6 hours ago", type: "Subjective" },
  { student: "Anita Singh", test: "Science Theory Test", submitted: "8 hours ago", type: "Subjective" }
];

const recentPerformance = [
  { test: "Math Quiz Ch-4", avgScore: 87, topScore: 98, attempts: 42 },
  { test: "Science Test", avgScore: 92, topScore: 100, attempts: 38 },
  { test: "English Grammar", avgScore: 84, topScore: 96, attempts: 40 }
];

import { useEffect, useState } from "react";
import { getTests } from "@/lib/api";
export function TeacherDashboard() {

const [serverTests, setServerTests] = useState<any[] | null>(null);
useEffect(() => {
  const raw = localStorage.getItem("auth");
  if (!raw) return;
  try {
    const { token } = JSON.parse(raw);
    getTests(token).then(setServerTests).catch(() => {});
  } catch {}
}, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Class 5 Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Mrs. Gupta</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <Button className="flex-1 sm:flex-none">
            <Plus className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Create Test</span>
            <span className="sm:hidden">Test</span>
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Users className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Manage Students</span>
            <span className="sm:hidden">Students</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teacherStats.map((stat, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Tests */}
        <div className="lg:col-span-2">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>My Tests</CardTitle>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  New Test
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeTests.map((test, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{test.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">{test.type}</Badge>
                          <Badge variant={test.status === "Active" ? "default" : "secondary"}>
                            {test.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">⏱️ {test.timeLimit}</span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {test.completed}/{test.students} students completed
                      </span>
                      <span className="text-muted-foreground">Created: {test.created}</span>
                    </div>
                    
                    <Progress value={(test.completed / test.students) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Reviews */}
        <div className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" />
                Pending Reviews
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingReviews.map((review, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-muted/50 transition-smooth">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium">{review.student}</p>
                        <p className="text-xs text-muted-foreground">{review.test}</p>
                        <p className="text-xs text-muted-foreground mt-1">{review.submitted}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {review.type}
                      </Badge>
                    </div>
                    <Button size="sm" className="w-full mt-2">
                      Review Now
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Performance */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Performance Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPerformance.map((perf, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{perf.test}</span>
                      <span className="text-muted-foreground">{perf.attempts} attempts</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Avg: {perf.avgScore}%</span>
                      <span>Top: {perf.topScore}%</span>
                    </div>
                    <Progress value={perf.avgScore} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}