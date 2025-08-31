import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/progress-ring";
import { ChartLine, Play, Search, MessageCircle, Code } from "lucide-react";

export default function Landing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Master <span className="text-primary">Algorithms</span> & <span className="text-primary">Data Structures</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Personalized learning journey with diagnostic assessment, Socratic tutoring, and hands-on coding practice
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/diagnostic">
              <Button size="lg" className="text-lg font-semibold" data-testid="button-start-assessment">
                <ChartLine className="mr-2 h-5 w-5" />
                Start Assessment
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg font-semibold" data-testid="button-view-demo">
              <Play className="mr-2 h-5 w-5" />
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Overview */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <Card>
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Diagnosis</h3>
            <p className="text-muted-foreground">
              Assess your current level with targeted questions covering Big-O, data structures, and algorithms
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Socratic Tutoring</h3>
            <p className="text-muted-foreground">
              Learn through guided questions that help you discover solutions naturally
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Code className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Code Practice</h3>
            <p className="text-muted-foreground">
              Fill-in-the-blanks coding exercises with step-by-step validation
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Progress Dashboard Preview */}
      <section className="bg-card rounded-xl border border-border p-8">
        <h2 className="text-2xl font-bold mb-6">Track Your Progress</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="text-center">
            <ProgressRing value={0} size={80} className="mx-auto mb-3" />
            <h3 className="font-semibold">Foundations</h3>
            <p className="text-sm text-muted-foreground">Start here</p>
          </div>

          <div className="text-center">
            <ProgressRing value={0} size={80} className="mx-auto mb-3" />
            <h3 className="font-semibold">Data Structures</h3>
            <p className="text-sm text-muted-foreground">Next step</p>
          </div>

          <div className="text-center">
            <ProgressRing value={0} size={80} className="mx-auto mb-3" />
            <h3 className="font-semibold">Algorithms</h3>
            <p className="text-sm text-muted-foreground">Advanced</p>
          </div>

          <div className="text-center">
            <ProgressRing value={0} size={80} className="mx-auto mb-3" />
            <h3 className="font-semibold">Advanced Topics</h3>
            <p className="text-sm text-muted-foreground">Expert level</p>
          </div>
        </div>

        <div className="text-center">
          <Link href="/diagnostic">
            <Button size="lg" data-testid="button-get-started">
              Get Started - Take Assessment
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Code className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold">AED Tutor</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Master algorithms and data structures with personalized learning paths and Socratic tutoring.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Learning</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/diagnostic" className="hover:text-foreground transition-colors">Start Assessment</Link></li>
                <li><Link href="/roadmap" className="hover:text-foreground transition-colors">Browse Topics</Link></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Practice Problems</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Community</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 AED Tutor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
