import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, BrainCircuit, Zap, CheckCircle2, Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import student1 from "@/assets/images/students/student_1.jpg";
import student2 from "@/assets/images/students/student_2.jpg";
import student3 from "@/assets/images/students/student_3.jpg";
import student4 from "@/assets/images/students/student_4.jpg";
import student5 from "@/assets/images/students/student_5.jpg";

import logo1 from "@/assets/images/logos/logo_1.png";
import logo2 from "@/assets/images/logos/logo_2.png";
import logo3 from "@/assets/images/logos/logo_3.png";
import logo4 from "@/assets/images/logos/logo_4.png";
import logo5 from "@/assets/images/logos/logo_5.png";
import logo6 from "@/assets/images/logos/logo_6.png";

const reviews = [
  {
    name: "Alex Johnson",
    role: "Medical Student",
    content: "StudyAI transformed my exam prep. Summarizing 200-page textbooks used to take days, now it takes seconds.",
    image: student1,
    rating: 5
  },
  {
    name: "Sarah Chen",
    role: "Law Student",
    content: "The citation feature is a lifesaver. I can instantly find the exact page for any legal precedent.",
    image: student2,
    rating: 5
  },
  {
    name: "Michael Smith",
    role: "Engineering Major",
    content: "Generating quizzes from my lecture notes helped me identify my weak spots before the finals.",
    image: student3,
    rating: 4
  },
  {
    name: "Emily Davis",
    role: "History Student",
    content: "I love how it organizes my sources. It's like having a personal research assistant 24/7.",
    image: student4,
    rating: 5
  }
];

const logos = [logo1, logo2, logo3, logo4, logo5, logo6];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-primary/10 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <GraduationCap size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">StudyAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex hover-elevate">Features</Button>
            <Button variant="ghost" className="hidden md:flex hover-elevate">Pricing</Button>
            <Button asChild className="shadow-lg shadow-primary/20 hover-elevate active-elevate-2">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now with GPT-4 Support
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.05] mb-6 tracking-tight">
              Supercharge your <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">study routine</span> with AI
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              Upload your textbooks and lecture notes. Let our AI summarize chapters, create quizzes, and answer your questions instantly.
            </p>
            <div className="flex flex-col sm:row gap-4">
              <Button size="lg" className="min-h-12 px-8 text-lg shadow-xl shadow-primary/25 hover-elevate active-elevate-2" asChild>
                <a href="/api/login">Sign Up Now</a>
              </Button>
              <Button size="lg" variant="outline" className="min-h-12 px-8 text-lg bg-white hover-elevate active-elevate-2" asChild>
                <a href="/api/login">Log In</a>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-3">
                {[student1, student2, student3, student4, student5].map((img, i) => (
                  <Avatar key={i} className="h-10 w-10 border-2 border-white ring-2 ring-slate-100 ring-offset-0">
                    <AvatarImage src={img} alt="User" className="object-cover" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <p className="font-medium text-slate-700">Trusted by 50,000+ students globally</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 p-3 overflow-hidden transition-all duration-700 hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.15)] group">
              <div className="bg-slate-50 rounded-xl overflow-hidden aspect-[4/3] relative">
                <div className="absolute top-0 left-0 right-0 h-12 bg-white border-b border-slate-100 flex items-center px-4 gap-2 z-10">
                  <div className="h-3 w-3 rounded-full bg-red-400/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <div className="h-3 w-3 rounded-full bg-green-400/80" />
                  <div className="flex-1 ml-2">
                    <div className="h-5 w-40 bg-slate-100 rounded-md mx-auto" />
                  </div>
                </div>
                
                <div className="p-8 mt-12 space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Zap size={24} />
                    </div>
                    <div>
                      <div className="h-4 w-32 bg-slate-200 rounded mb-2" />
                      <div className="h-3 w-48 bg-slate-100 rounded" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-4 w-full bg-slate-200 rounded animate-pulse" />
                    <div className="h-4 w-11/12 bg-slate-200 rounded animate-pulse" />
                    <div className="h-4 w-4/5 bg-slate-200 rounded animate-pulse" />
                  </div>

                  <div className="mt-8 p-5 bg-white rounded-xl shadow-sm border border-slate-100 transform transition-transform group-hover:translate-x-2 duration-500">
                    <div className="flex gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <BrainCircuit size={20} className="text-blue-600" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="h-3 w-3/4 bg-slate-200 rounded" />
                        <div className="h-3 w-full bg-slate-100 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating decoration */}
            <div className="absolute -bottom-6 -right-6 h-24 w-24 bg-white rounded-2xl shadow-xl border border-slate-100 flex items-center justify-center p-4 animate-bounce duration-[3000ms]">
               <CheckCircle2 size={40} className="text-green-500" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Marquee */}
      <section className="py-12 border-y border-slate-100 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Empowering students from top institutions</p>
        </div>
        <div className="flex overflow-hidden group">
          <div className="flex animate-marquee whitespace-nowrap py-4">
            {[...logos, ...logos, ...logos].map((logo, i) => (
              <div key={i} className="mx-12 h-10 w-32 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <img src={logo} alt={`Partner ${i}`} className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight text-slate-900">Everything you need to ace exams</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">Stop drowning in PDFs. Our AI transforms static documents into interactive learning experiences that stick.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Smart Library",
                desc: "Organize all your study materials in a centralized workspace that understands your context.",
                color: "bg-blue-50 text-blue-600"
              },
              {
                icon: BrainCircuit,
                title: "Deep Analysis",
                desc: "Extract complex concepts and generate comprehensive summaries from lengthy documents in seconds.",
                color: "bg-purple-50 text-purple-600"
              },
              {
                icon: Zap,
                title: "Interactive Q&A",
                desc: "Have a real-time conversation with your notes. Get precise answers with verifiable citations.",
                color: "bg-amber-50 text-amber-600"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -8 }}
                className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] transition-all duration-300 group"
              >
                <div className={`h-16 w-16 rounded-2xl shadow-sm flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 ${feature.color}`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight text-slate-900">What our students are saying</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Join thousands of students who have revolutionized their learning process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow duration-300 relative group"
              >
                <Quote className="absolute top-6 right-8 text-slate-100 h-16 w-16 -z-0 transition-colors group-hover:text-primary/5" />
                <div className="relative z-10">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={18} className={idx < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"} />
                    ))}
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed italic mb-8">"{review.content}"</p>
                </div>
                <div className="flex items-center gap-4 relative z-10">
                  <Avatar className="h-14 w-14 border-2 border-slate-50 shadow-sm">
                    <AvatarImage src={review.image} className="object-cover" />
                    <AvatarFallback>{review.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{review.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
          <div className="absolute top-0 left-0 w-full h-full -z-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to transform your study?</h2>
            <p className="text-xl text-primary-foreground/90 mb-10 max-w-xl mx-auto">Start your journey today and experience the future of education with StudyAI.</p>
            <Button size="lg" variant="secondary" className="min-h-14 px-10 text-xl font-bold rounded-2xl hover-elevate active-elevate-2 shadow-xl" asChild>
              <a href="/api/login">Start Free Trial</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-white mb-6 group cursor-pointer">
              <div className="bg-primary/20 p-2 rounded-lg text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <GraduationCap size={24} />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">StudyAI</span>
            </div>
            <p className="max-w-xs text-base leading-relaxed mb-8">Making education accessible and interactive for students worldwide through cutting-edge artificial intelligence.</p>
            <div className="flex gap-4">
               {/* Social placeholders */}
               <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"><Zap size={18} /></div>
               <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"><BrainCircuit size={18} /></div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Use Cases</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-sm text-center">
          <p>© 2026 StudyAI Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

