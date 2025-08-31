import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RoadmapNode } from "@/components/roadmap-node";
import { roadmapData, getRoadmapByLevel } from "@/data/roadmap-data";
import { CheckCircle, Clock, Lock, ArrowRight } from "lucide-react";

export default function Roadmap() {
  const [nodes, setNodes] = useState(roadmapData);
  const [userLevel, setUserLevel] = useState('basic');
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    // Load user level from localStorage
    const level = localStorage.getItem('userLevel') || 'basic';
    setUserLevel(level);
    
    // Update roadmap based on level
    const updatedNodes = getRoadmapByLevel(level);
    setNodes(updatedNodes);
    
    // Calculate overall progress
    const completedNodes = updatedNodes.filter(node => node.status === 'completed').length;
    const totalNodes = updatedNodes.length;
    setOverallProgress(Math.round((completedNodes / totalNodes) * 100));
  }, []);

  const groupedNodes = {
    foundations: nodes.filter(node => node.category === 'foundations'),
    dataStructures: nodes.filter(node => node.category === 'dataStructures'),
    algorithms: nodes.filter(node => node.category === 'algorithms'),
    advanced: nodes.filter(node => node.category === 'advanced')
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'available':
        return <ArrowRight className="h-5 w-5 text-primary" />;
      default:
        return <Lock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: 'bg-green-100 text-green-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      available: 'bg-blue-100 text-blue-800',
      locked: 'bg-gray-100 text-gray-600'
    };
    
    const labels = {
      completed: 'Completed',
      'in-progress': 'In Progress',
      available: 'Available',
      locked: 'Locked'
    };

    return (
      <span className={`text-sm px-2 py-1 rounded ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Learning Roadmap</h1>
          <p className="text-muted-foreground">
            Personalized path based on your {userLevel} level assessment
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{overallProgress}%</div>
          <div className="text-sm text-muted-foreground">Overall Progress</div>
        </div>
      </div>

      {Object.entries(groupedNodes).map(([category, categoryNodes]) => {
        if (categoryNodes.length === 0) return null;
        
        const categoryProgress = categoryNodes.reduce((acc, node) => acc + node.progress, 0) / categoryNodes.length;
        const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, ' $1');
        
        return (
          <div key={category} className="mb-8" data-testid={`section-${category}`}>
            <div className="flex items-center mb-4">
              <div className="w-6 h-6 rounded-full flex items-center justify-center mr-3">
                {getStatusIcon(categoryNodes.some(n => n.status === 'completed') ? 'completed' : 
                            categoryNodes.some(n => n.status === 'in-progress') ? 'in-progress' : 
                            categoryNodes.some(n => n.status === 'available') ? 'available' : 'locked')}
              </div>
              <h2 className="text-xl font-semibold">{categoryTitle}</h2>
              <div className="ml-auto">
                {getStatusBadge(categoryNodes.every(n => n.status === 'completed') ? 'completed' : 
                              categoryNodes.some(n => n.status === 'in-progress') ? 'in-progress' : 
                              categoryNodes.some(n => n.status === 'available') ? 'available' : 'locked')}
              </div>
            </div>
            
            <div className="ml-9 mb-4">
              <Progress value={categoryProgress} className="h-2" />
              <div className="text-sm text-muted-foreground mt-1">
                {Math.round(categoryProgress)}% complete
              </div>
            </div>
            
            <div className="ml-9 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryNodes.map(node => (
                <RoadmapNode 
                  key={node.id} 
                  node={node}
                  data-testid={`node-${node.id}`}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
