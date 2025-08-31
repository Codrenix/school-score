import { useState } from "react";
import { Clock, CheckCircle, AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is 15 × 8?",
    options: ["120", "125", "115", "130"],
    correct: 0
  },
  {
    id: 2,
    question: "Which of these is a prime number?",
    options: ["15", "21", "17", "25"],
    correct: 2
  },
  {
    id: 3,
    question: "What is the area of a rectangle with length 12 cm and width 8 cm?",
    options: ["96 cm²", "40 cm²", "20 cm²", "48 cm²"],
    correct: 0
  }
];

interface TestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testTitle: string;
  duration: string;
  questionCount: number;
}

export function TestModal({ isOpen, onClose, testTitle, duration, questionCount }: TestModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleNext = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let correct = 0;
    sampleQuestions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correct++;
      }
    });
    return Math.round((correct / sampleQuestions.length) * 100);
  };

  if (isSubmitted) {
    const score = calculateScore();
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-success" />
              Test Completed!
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{score}%</div>
              <p className="text-muted-foreground">Your Score</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-semibold">{Object.keys(answers).length}</div>
                <div className="text-sm text-muted-foreground">Answered</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-success">
                  {sampleQuestions.filter(q => answers[q.id] === q.correct).length}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
            </div>
            
            <Progress value={score} className="h-3" />
            
            <Button onClick={onClose} className="w-full">
              Back to Dashboard
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>{testTitle}</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Test Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-muted/30 rounded-lg">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">Question {currentQuestion + 1} of {sampleQuestions.length}</Badge>
                <Badge variant="secondary">{duration}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Clock className="h-5 w-5" />
              <span className={timeLeft < 300 ? "text-destructive" : ""}>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {sampleQuestions[currentQuestion].question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={answers[sampleQuestions[currentQuestion].id]?.toString() || ""}
                onValueChange={(value) => handleAnswerSelect(sampleQuestions[currentQuestion].id, parseInt(value))}
                className="space-y-3"
              >
                {sampleQuestions[currentQuestion].options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              <Button 
                variant="outline" 
                onClick={handleNext}
                disabled={currentQuestion === sampleQuestions.length - 1}
              >
                Next
              </Button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                {Object.keys(answers).length} of {sampleQuestions.length} answered
              </div>
              {currentQuestion === sampleQuestions.length - 1 && (
                <Button onClick={handleSubmit}>
                  Submit Test
                </Button>
              )}
            </div>
          </div>

          {/* Progress */}
          <Progress value={((currentQuestion + 1) / sampleQuestions.length) * 100} />
        </div>
      </DialogContent>
    </Dialog>
  );
}