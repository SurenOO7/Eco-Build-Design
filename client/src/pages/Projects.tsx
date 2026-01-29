import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useProjects } from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "One-story", "Two-story", "Garage", "Attic"];

  const filteredProjects = projects?.filter(project => {
    if (filter === "All") return true;
    return project.category.includes(filter) || (filter === "Attic" && project.title.toLowerCase().includes("attic"));
  });

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />

      <section className="bg-slate-900 text-white py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Projects</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Choose from our collection of ready-made SIP panel house designs. 
            All projects can be customized to your specific needs.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50 min-h-[600px]">
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((cat) => (
              <Button
                key={cat}
                onClick={() => setFilter(cat)}
                variant={filter === cat ? "default" : "outline"}
                className={`rounded-full px-6 ${
                  filter === cat 
                    ? "bg-primary hover:bg-primary/90 text-white border-primary" 
                    : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredProjects && filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">No projects found in this category.</p>
              <Button 
                variant="link" 
                onClick={() => setFilter("All")}
                className="text-primary mt-2"
              >
                View all projects
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
