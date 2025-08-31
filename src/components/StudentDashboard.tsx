import { useState } from "react";
import { BookOpen, Clock, Trophy, TrendingUp, Play, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TestModal } from "./TestModal";

const studentStats = [
  { title: "Tests Completed", value: "23", icon: CheckCircle, color: "text-success" },
  { title: "Average Score", value: "87%", icon: Trophy, color: "text-warning" },
  { title: "Pending Tests", value: "3", icon: Clock, color: "text-info" },
  { title: "Class Rank", value: "#5", icon: TrendingUp, color: "text-primary" }
];

const availableTests = [
  {
    title: "Mathematics Quiz - Chapter 6",
    subject: "Mathematics",
    duration: "30 min",
    questions: 25,
    deadline: "2024-01-20",
    status: "Available",
    difficulty: "Medium"
  },
  {
    title: "Science Theory Test",
    subject: "Science", 
    duration: "60 min",
    questions: 15,
    deadline: "2024-01-18",
    status: "Due Soon",
    difficulty: "Hard"
  },
  {
    title: "English Grammar Assessment",
    subject: "English",
    duration: "45 min", 
    questions: 20,
    deadline: "2024-01-22",
    status: "Available",
    difficulty: "Easy"
  }
];

const recentResults = [
  { test: "Math Quiz Ch-5", score: 92, maxScore: 100, date: "2024-01-15", rank: 3 },
  { test: "Science Test", score: 88, maxScore: 100, date: "2024-01-12", rank: 5 },
  { test: "English Assessment", score: 95, maxScore: 100, date: "2024-01-10", rank: 1 },
  { test: "History Quiz", score: 84, maxScore: 100, date: "2024-01-08", rank: 7 }
];

const progressData = [
  { subject: "Mathematics", score: 89, tests: 8, trend: "+5%" },
  { subject: "Science", score: 91, tests: 6, trend: "+8%" },
  { subject: "English", score: 87, tests: 7, trend: "+2%" },
  { subject: "History", score: 85, tests: 5, trend: "-1%" }
];

export function StudentDashboard() {
  const [selectedTest, setSelectedTest] = useState<{ title: string; duration: string; questions: number } | null>(null);

  const handleStartTest = (test: typeof availableTests[0]) => {
    setSelectedTest({
      title: test.title,
      duration: test.duration,
      questions: test.questions
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">My Dashboard</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Welcome back, Aarav Sharma - Class 5</p>
        </div>
        <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Trophy className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">View Achievements</span>
            <span className="sm:hidden">Awards</span>
          </Button>
          <Button className="flex-1 sm:flex-none">
            <BookOpen className="h-4 w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Study Materials</span>
            <span className="sm:hidden">Study</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {studentStats.map((stat, index) => (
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
        {/* Available Tests */}
        <div className="lg:col-span-2">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Available Tests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {availableTests.map((test, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3 hover:bg-muted/30 transition-smooth">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{test.title}</h3>
                        <p className="text-sm text-muted-foreground">{test.subject}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline">{test.difficulty}</Badge>
                          <Badge variant={test.status === "Due Soon" ? "destructive" : "default"}>
                            {test.status}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        className={test.status === "Due Soon" ? "bg-destructive" : ""}
                        onClick={() => handleStartTest(test)}
                      >
                        {test.status === "Due Soon" ? (
                          <>
                            <AlertCircle className="h-4 w-4 mr-2" />
                            Start Now
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Start Test
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="block">⏱️ Duration</span>
                        <span className="font-medium text-foreground">{test.duration}</span>
                      </div>
                      <div>
                        <span className="block">❓ Questions</span>
                        <span className="font-medium text-foreground">{test.questions}</span>
                      </div>
                      <div>
                        <span className="block">📅 Deadline</span>
                        <span className="font-medium text-foreground">{test.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          {/* Recent Results */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-warning" />
                Recent Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentResults.map((result, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{result.test}</span>
                      <Badge variant={result.rank <= 3 ? "default" : "secondary"}>
                        Rank #{result.rank}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span>{result.score}/{result.maxScore}</span>
                      <span>{result.date}</span>
                    </div>
                    <Progress value={(result.score / result.maxScore) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Subject Progress */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Subject Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {progressData.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{subject.subject}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{subject.score}%</span>
                        <span className={`text-xs ${subject.trend.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                          {subject.trend}
                        </span>
                      </div>
                    </div>
                    <Progress value={subject.score} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {subject.tests} tests completed
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Test Modal */}
      {selectedTest && (
        <TestModal 
          isOpen={!!selectedTest}
          onClose={() => setSelectedTest(null)}
          testTitle={selectedTest.title}
          duration={selectedTest.duration}
          questionCount={selectedTest.questions}
        />
      )}
    </div>
  );
}