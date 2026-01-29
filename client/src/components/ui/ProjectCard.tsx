import { Link } from "wouter";
import { ArrowRight, Ruler, Wallet } from "lucide-react";
import type { Project } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10" />
        
        {/* Simple image tag with object-cover */}
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {project.featured && (
          <Badge className="absolute top-4 left-4 z-20 bg-accent hover:bg-accent text-white border-none shadow-lg">
            Featured
          </Badge>
        )}

        <Badge variant="secondary" className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur text-primary font-bold shadow-sm">
          {project.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="mt-2 text-muted-foreground text-sm line-clamp-2 flex-grow">
          {project.description}
        </p>

        {/* Specs Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-t border-b border-border/50">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Ruler className="h-4 w-4 text-primary" />
            <span className="font-medium">{project.area} m²</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Wallet className="h-4 w-4 text-primary" />
            <span className="font-medium">{project.price}</span>
          </div>
        </div>

        {/* Action */}
        <div className="mt-6">
          <Link href={`/projects/${project.id}`}>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-300 group/btn">
              View Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
