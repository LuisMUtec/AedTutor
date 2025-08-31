import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, Lock, Play, BookOpen } from "lucide-react";
import { RoadmapNode as RoadmapNodeType } from "@/data/roadmap-data";

interface RoadmapNodeProps {
  node: RoadmapNodeType;
}

export function RoadmapNode({ node }: RoadmapNodeProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-200 bg-green-50';
      case 'in-progress':
        return 'border-yellow-200 bg-yellow-50';
      case 'available':
        return 'border-primary bg-primary/5 border-2';
      default:
        return 'border-border bg-muted/30 opacity-60';
    }
  };

  const getActionButton = () => {
    const firstProblem = node.problems[0];
    
    switch (node.status) {
      case 'completed':
        return (
          <Button variant="outline" size="sm" className="text-green-600 border-green-200">
            <BookOpen className="w-3 h-3 mr-1" />
            Review
          </Button>
        );
      case 'in-progress':
      case 'available':
        if (firstProblem) {
          return (
            <Link href={`/tutor/${node.id}/${firstProblem.id}`}>
              <Button size="sm" data-testid={`button-start-${node.id}`}>
                <Play className="w-3 h-3 mr-1" />
                {node.status === 'in-progress' ? 'Continue' : 'Start Learning'}
              </Button>
            </Link>
          );
        }
        return (
          <Button size="sm" disabled>
            <Play className="w-3 h-3 mr-1" />
            Coming Soon
          </Button>
        );
      default:
        return (
          <div className="text-sm text-muted-foreground flex items-center">
            <Lock className="w-3 h-3 mr-1" />
            Locked
          </div>
        );
    }
  };

  const getStatusIcon = () => {
    switch (node.status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'available':
        return <Play className="h-4 w-4 text-primary" />;
      default:
        return <Lock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <Card 
      className={`roadmap-node cursor-pointer ${getStatusColor(node.status)} ${
        node.status === 'locked' ? 'cursor-not-allowed' : ''
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-sm">{node.title}</span>
          {getStatusIcon()}
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {node.description}
        </p>
        
        {node.status !== 'locked' && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Progress</span>
              <span>{node.progress}%</span>
            </div>
            <Progress value={node.progress} className="h-1" />
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {node.problems.slice(0, 2).map((problem, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {problem.difficulty}
              </Badge>
            ))}
            {node.problems.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{node.problems.length - 2}
              </Badge>
            )}
          </div>
          
          {getActionButton()}
        </div>
        
        {node.prerequisites.length > 0 && node.status === 'locked' && (
          <div className="mt-2 text-xs text-muted-foreground">
            Complete {node.prerequisites.join(', ')} first
          </div>
        )}
      </CardContent>
    </Card>
  );
}
