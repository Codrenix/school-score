import { Users, BookOpen, BarChart3, Settings, Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const stats = [
  { title: "Total Classes", value: "24", change: "+3 this month", icon: BookOpen },
  { title: "Active Teachers", value: "67", change: "+12 this month", icon: Users },
  { title: "Total Students", value: "1,248", change: "+89 this month", icon: Users },
  { title: "Tests Conducted", value: "342", change: "+67 this week", icon: BarChart3 }
];

const classes = [
  { name: "Class 1", teacher: "Mrs. Sharma", students: 45, tests: 12, performance: 87 },
  { name: "Class 2", teacher: "Mr. Kumar", students: 42, tests: 15, performance: 92 },
  { name: "Class 3", teacher: "Ms. Patel", students: 38, tests: 18, performance: 85 },
  { name: "Class 4", teacher: "Mr. Singh", students: 41, tests: 14, performance: 89 },
  { name: "Class 5", teacher: "Mrs. Gupta", students: 39, tests: 16, performance: 91 }
];

const recentActivities = [
  { action: "New test created", class: "Class 5", teacher: "Mrs. Gupta", time: "2 hours ago" },
  { action: "Results published", class: "Class 3", teacher: "Ms. Patel", time: "4 hours ago" },
  { action: "Student enrolled", class: "Class 1", teacher: "Mrs. Sharma", time: "6 hours ago" },
  { action: "Test completed", class: "Class 2", teacher: "Mr. Kumar", time: "8 hours ago" }
];

export function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">School Dashboard</h1>
          <p className="text-muted-foreground">Manage your school's testing system</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <Button className="flex-1 sm:flex-none">
            <Plus className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Add Class</span>
            <span className="sm:hidden">Add</span>
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Settings className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Settings</span>
            <span className="sm:hidden">Settings</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-success">{stat.change}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Classes Overview */}
        <div className="lg:col-span-2">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Classes Overview</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search classes..." className="pl-9 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {classes.map((classData, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-semibold">
                        {classData.name.split(' ')[1]}
                      </div>
                      <div>
                        <h3 className="font-medium">{classData.name}</h3>
                        <p className="text-sm text-muted-foreground">{classData.teacher}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium">{classData.students}</p>
                        <p className="text-muted-foreground">Students</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{classData.tests}</p>
                        <p className="text-muted-foreground">Tests</p>
                      </div>
                      <div className="text-center">
                        <Badge variant={classData.performance >= 90 ? "default" : "secondary"}>
                          {classData.performance}%
                        </Badge>
                        <p className="text-muted-foreground text-xs mt-1">Performance</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <div>
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.class} • {activity.teacher}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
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