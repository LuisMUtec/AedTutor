import { Link, useLocation } from "wouter";
import { Code } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Code className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AED Tutor</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              href="/roadmap" 
              className={`transition-colors ${
                location === '/roadmap' 
                  ? 'text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="nav-roadmap"
            >
              Dashboard
            </Link>
            <Link 
              href="/diagnostic" 
              className={`transition-colors ${
                location === '/diagnostic' 
                  ? 'text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="nav-diagnostic"
            >
              Assessment
            </Link>
            <Link 
              href="/diagnostic"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
              data-testid="nav-start-learning"
            >
              Start Learning
            </Link>
          </div>
          
          <button className="md:hidden" data-testid="nav-mobile-menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
