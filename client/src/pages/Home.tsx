import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Award, Clock } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Link } from "wouter";

export default function Home() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(courses.map(c => c.category)))];
  
  const filteredCourses = filter === "All" 
    ? courses 
    : courses.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Features Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-secondary/30 skew-y-3 transform origin-bottom-right translate-y-20 z-0"></div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">{t('whyUs')}</h2>
              <p className="text-muted-foreground text-lg">
                {t('whyUsDesc')}
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: <TrendingUp className="h-8 w-8 text-primary" />,
                  title: t('feature1Title'), 
                  desc: t('feature1Desc')
                },
                { 
                  icon: <Clock className="h-8 w-8 text-primary" />,
                  title: t('feature2Title'), 
                  desc: t('feature2Desc')
                },
                { 
                  icon: <Award className="h-8 w-8 text-primary" />,
                  title: t('feature3Title'), 
                  desc: t('feature3Desc')
                }
              ].map((feature, idx) => (
                <div key={idx} className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-heading font-bold text-2xl mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">{t('popularCourses')}</h2>
                <p className="text-muted-foreground text-lg">{t('popularCoursesDesc')}</p>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <Button 
                    key={cat} 
                    variant={filter === cat ? "default" : "outline"}
                    onClick={() => setFilter(cat)}
                    className="rounded-full"
                  >
                    {cat === "All" ? t('allCategories') : cat}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <Link href="/courses">
                <Button size="lg" variant="outline" className="px-10 py-6 text-lg rounded-full border-2 hover:bg-secondary">
                  {t('viewAllCourses')} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Testimonial / Stats */}
        <section className="py-24 bg-card border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              {[
                { label: t('statStudents'), value: "50,000+" },
                { label: t('statCourses'), value: "100+" },
                { label: t('statInstructors'), value: "30+" },
                { label: t('statRating'), value: "4.9/5" },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-heading">{stat.value}</div>
                  <div className="text-muted-foreground text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary z-0">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-8 text-white">{t('readyToStart')}</h2>
            <p className="text-xl md:text-2xl opacity-90 mb-12 max-w-3xl mx-auto text-white/90 font-light">
              {t('ctaDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" variant="secondary" className="text-primary font-bold text-xl px-12 h-16 rounded-full shadow-2xl hover:scale-105 transition-transform">
                {t('signUpFree')}
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent text-white border-white/40 hover:bg-white/10 font-bold text-xl px-12 h-16 rounded-full">
                {t('inquireMore')}
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-background pt-20 pb-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl font-heading">LF</span>
                </div>
                <span className="font-heading font-bold text-2xl">LearnFlow</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t('whyUsDesc')}
              </p>
              <div className="flex space-x-4">
                {/* Social Icons Placeholder */}
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer">FB</div>
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer">TW</div>
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer">IG</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 font-heading">{t('courses')}</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Data Science</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Digital Marketing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">UX/UI Design</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Business Strategy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 font-heading">{t('aboutUs')}</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t('aboutUs')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('instructor')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('contactUs')}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 font-heading">{t('subscribe')}</h4>
              <p className="text-muted-foreground mb-4">{t('ctaDesc').substring(0, 50)}...</p>
              <div className="flex gap-2">
                <input type="email" placeholder={t('emailPlaceholder')} className="bg-secondary border border-border rounded-lg px-4 py-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <Button className="shrink-0">{t('send')}</Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© 2025 LearnFlow. {t('rightsReserved')}.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
