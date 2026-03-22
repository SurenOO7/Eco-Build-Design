import { Link, useRoute } from "wouter";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProject } from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { ArrowLeft, Check, Ruler, Layout, Calendar, Wallet } from "lucide-react";

export default function ProjectDetails() {
  const [match, params] = useRoute("/projects/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: project, isLoading, isError } = useProject(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="h-[calc(100vh-80px)] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button variant="outline">Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />

      {/* Breadcrumb / Back */}
      <div className="bg-slate-50 border-b border-border">
        <div className="container py-4">
          <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalog
          </Link>
        </div>
      </div>

      <main className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Images & Desc */}
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 shadow-sm border border-border">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">{project.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 border border-slate-100">
              <h3 className="font-display font-bold text-xl mb-4">Included in the Kit:</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Exterior walls SIP 174mm",
                  "Internal partitions 124mm",
                  "Roof panels SIP 174mm",
                  "Floor panels SIP 224mm",
                  "Assembly timber (dried, calibrated)",
                  "Fasteners and foam",
                  "Project documentation"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="h-5 w-5 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Specs & Form */}
          <div className="lg:col-span-5 space-y-8">
            {/* Specs Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-24">
              <div className="flex items-baseline justify-between mb-8 border-b border-slate-100 pb-6">
                <span className="text-lg text-slate-500">Price from</span>
                <span className="text-3xl font-display font-bold text-primary">{project.price}</span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Ruler className="h-4 w-4" /> Total Area
                  </div>
                  <p className="font-bold text-lg text-slate-900">{project.area} m²</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Layout className="h-4 w-4" /> Category
                  </div>
                  <p className="font-bold text-lg text-slate-900">{project.category}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Calendar className="h-4 w-4" /> Build Time
                  </div>
                  <p className="font-bold text-lg text-slate-900">2-3 Weeks</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Wallet className="h-4 w-4" /> Warranty
                  </div>
                  <p className="font-bold text-lg text-slate-900">5 Years</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20">
                  Request Detailed Quote
                </Button>
                <Button variant="outline" className="w-full h-12 text-lg">
                  Download Floor Plan
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-400">
                  Have questions about this project?<br />
                  Call us: <a href="tel:+3748005117325" className="text-primary font-bold hover:underline">+374 (800) 511-73-25</a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <section className="bg-slate-50 py-16">
        <div className="container max-w-4xl mx-auto text-center">
           <h2 className="text-2xl font-display font-bold mb-8">Not exactly what you're looking for?</h2>
           <p className="text-muted-foreground mb-8">
             We can modify any project or design a custom house from scratch according to your sketches.
           </p>
           <Link href="/contact">
             <Button variant="secondary" size="lg">Contact for Custom Design</Button>
           </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
