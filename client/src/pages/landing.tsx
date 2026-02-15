import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, BrainCircuit, Zap, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <GraduationCap size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">StudyAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex">Features</Button>
            <Button variant="ghost" className="hidden md:flex">Pricing</Button>
            <Button asChild className="shadow-lg shadow-primary/20">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now with GPT-4 Support
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-900 leading-[1.1] mb-6">
              Supercharge your <span className="text-primary">study routine</span> with AI
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Upload your textbooks and lecture notes. Let our AI summarize chapters, create quizzes, and answer your questions instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-12 px-8 text-base shadow-xl shadow-primary/25" asChild>
                <a href="/api/login">Sign Up Now</a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white" asChild>
                <a href="/api/login">Log In</a>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white" />
                ))}
              </div>
              <p>Trusted by 10,000+ students</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Abstract decorative elements */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse" />
            
            <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 overflow-hidden rotate-1 hover:rotate-0 transition-transform duration-500">
              {/* Fake UI illustration */}
              <div className="bg-slate-50 rounded-xl overflow-hidden aspect-[4/3] relative">
                <div className="absolute top-0 left-0 right-0 h-10 bg-white border-b border-slate-100 flex items-center px-4 gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                {/* Content mockup */}
                <div className="p-8 mt-8 space-y-4">
                  <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded animate-pulse" />
                  <div className="h-32 w-full bg-slate-100 rounded-lg border border-slate-200 p-4 mt-8 flex gap-4">
                     <div className="h-10 w-10 rounded-full bg-primary/20 flex-shrink-0" />
                     <div className="space-y-2 flex-1">
                        <div className="h-4 w-full bg-slate-200 rounded" />
                        <div className="h-4 w-5/6 bg-slate-200 rounded" />
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Everything you need to ace exams</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Stop drowning in PDFs. Our AI transforms static documents into interactive learning experiences.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Document Library",
                desc: "Store all your textbooks and notes in one secure, searchable place accessible from any device."
              },
              {
                icon: BrainCircuit,
                title: "AI Analysis",
                desc: "Instantly summarize complex topics and extract key concepts from 100+ page documents."
              },
              {
                icon: Zap,
                title: "Instant Answers",
                desc: "Ask questions like 'What are the key causes of WWI?' and get cited answers from your books."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-white mb-4">
              <GraduationCap size={24} />
              <span className="font-display font-bold text-xl">StudyAI</span>
            </div>
            <p className="max-w-xs text-sm text-slate-400">Making education accessible and interactive for students worldwide through artificial intelligence.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
              <li><a href="#" className="hover:text-white">Use Cases</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
