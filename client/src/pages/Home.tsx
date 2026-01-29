import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Clock, Leaf, ShieldCheck, Hammer, Layers, Key, Wallet, Home as HomeIcon } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/project-card"; // Need to check filename casing, usually lowercase
import { ProjectCard as CardComponent } from "@/components/ui/ProjectCard"; 
import { InquiryForm } from "@/components/inquiry/InquiryForm";
import { useProjects } from "@/hooks/use-projects";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: projects, isLoading } = useProjects();
  
  // Get featured or first 3 projects
  const featuredProjects = projects?.filter(p => p.featured).slice(0, 3) || projects?.slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />

      {/* HERO SECTION */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Unsplash image: Modern house construction wood forest */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
            alt="Modern SIP House" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
        </div>

        <div className="container relative z-10 text-white pt-20">
          <div className="max-w-3xl animate-in slide-in-from-bottom-10 duration-700 fade-in">
            <span className="inline-block px-3 py-1 rounded-full bg-accent text-white text-sm font-bold mb-6">
              #1 SIP Panel Technology
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
              Build Your Dream Home <br />
              <span className="text-primary-foreground">Fast, Warm & Reliable</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed">
              Energy-efficient SIP panel houses from the manufacturer. 
              Construction in 2-3 weeks with a 50-year warranty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/projects">
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 border-0">
                  View Projects
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2 border-white text-white bg-transparent hover:bg-white hover:text-slate-900">
                  Get Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES / TECHNOLOGY */}
      <section id="technology" className="py-20 bg-slate-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Why Choose SIP Technology?</h2>
            <p className="text-muted-foreground">
              Structural Insulated Panels (SIP) offer superior insulation and structural strength compared to traditional methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Leaf className="h-8 w-8 text-primary" />}
              title="Energy Efficient"
              description="Save up to 60% on heating costs thanks to superior thermal insulation properties."
            />
            <FeatureCard 
              icon={<Clock className="h-8 w-8 text-primary" />}
              title="Fast Assembly"
              description="Complete house assembly in just 2-3 weeks, regardless of the season."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-primary" />}
              title="Durable & Safe"
              description="Resistant to heavy loads, earthquakes, and fire-treated for maximum safety."
            />
            <FeatureCard 
              icon={<Wallet className="h-8 w-8 text-primary" />} // Fixed import reference, Wallet used above too
              title="Cost Effective"
              description="Significantly lower foundation and construction costs compared to brick or concrete."
            />
          </div>
        </div>
      </section>

      {/* PROJECT PREVIEW */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Popular Projects</h2>
              <p className="text-muted-foreground max-w-xl">
                Explore our catalog of ready-made designs optimized for comfort and efficiency.
              </p>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="text-primary hover:text-primary/80 group">
                View All Projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[400px] bg-slate-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <CardComponent key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-20 bg-primary/5">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Construction Stages</h2>
            <p className="text-muted-foreground">From foundation to housewarming in 5 simple steps.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              <ProcessStep 
                number="01"
                icon={<Layers className="h-6 w-6" />}
                title="Design & Contract"
                description="Choose a project or create a custom one. We sign the contract and start manufacturing."
              />
              <ProcessStep 
                number="02"
                icon={<Hammer className="h-6 w-6" />}
                title="Foundation"
                description="Installation of screw pile or concrete foundation usually takes 1-2 days."
              />
              <ProcessStep 
                number="03"
                icon={<HomeIcon className="h-6 w-6" />} // Using basic Home icon for assembly
                title="House Assembly"
                description="We assemble the walls, floors, and roof on your site in 2-3 weeks."
              />
              <ProcessStep 
                number="04"
                icon={<Key className="h-6 w-6" />}
                title="Finishing & Handover"
                description="Exterior/interior finishing, utilities connection, and handing over the keys."
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                Ready to Build Your <br />
                <span className="text-primary">Perfect Home?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Leave a request for a free consultation. We will calculate the cost of your project, 
                answer all questions about technology, and help you choose the best layout.
              </p>
              
              <ul className="space-y-4 mb-8">
                {['Free project estimate', 'Site visit and measurement', 'Detailed construction plan', 'Mortgage assistance'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <InquiryForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-6 bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function ProcessStep({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
  // Lucide icon imports handled at top of file, but we need dynamic here? No, passed as node.
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm relative group hover:-translate-y-1 transition-transform duration-300">
      <div className="absolute -top-4 -right-4 text-6xl font-black text-slate-100/80 z-0 select-none">
        {number}
      </div>
      <div className="relative z-10">
        <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}

// Importing Home icon locally for the ProcessStep usage above to fix TS error if not imported
// import { Home as HomeIcon } from "lucide-react"; 
