import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { courses } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Globe, Star, Users, BookOpen, Share2, Heart, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";

export default function CourseDetails() {
  const [, params] = useRoute("/course/:id");
  const courseId = params ? parseInt(params.id) : 0;
  const course = courses.find(c => c.id === courseId);
  const { language, t } = useLanguage();
  const { toast } = useToast();

  if (!course) {
    return <div className="flex items-center justify-center h-screen">Course not found</div>;
  }

  const handleAction = (action: string) => {
    toast({
      title: "Success",
      description: `${action} successful!`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      {/* Course Header */}
      <div className="bg-slate-900 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Link href="/courses">
            <Button variant="ghost" className="text-slate-300 hover:text-white mb-6 p-0 hover:bg-transparent">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Courses
            </Button>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30 border-none">
                  {course.category}
                </Badge>
                <Badge variant="outline" className="border-white/20 text-slate-300">
                  {course.level}
                </Badge>
              </div>
              
              <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4 leading-tight">
                {course.title[language]}
              </h1>
              
              <p className="text-lg text-slate-300 mb-6 max-w-2xl leading-relaxed">
                {course.description[language]}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 mb-8">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold text-white">{course.rating}</span>
                  <span>(245 {t('reviews')})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()} {t('students')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration[language]}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center text-lg font-bold">
                  {course.instructor[language].charAt(0)}
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t('instructor')}</div>
                  <div className="font-medium text-white">{course.instructor[language]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8 mt-8 lg:mt-0">
            
            {/* What you'll learn */}
            <Card>
              <CardContent className="p-6 md:p-8">
                <h3 className="font-heading text-xl font-bold mb-4">{t('courseContent')}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.syllabus.map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm">{item[language]}</span>
                    </div>
                  ))}
                  <div className="flex gap-3">
                    <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">Workshop</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor */}
            <div className="space-y-4">
              <h3 className="font-heading text-2xl font-bold">{t('instructor')}</h3>
              <div className="flex gap-4">
                 <div className="h-24 w-24 rounded-full bg-slate-200 flex items-center justify-center text-3xl font-bold shrink-0">
                  {course.instructor[language].charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{course.instructor[language]}</h4>
                  <p className="text-primary text-sm mb-2">Senior Instructor</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 relative">
            <div className="sticky top-24">
              <Card className="overflow-hidden shadow-lg border-primary/10">
                <div className="aspect-video relative">
                  <img src={course.image} alt={course.title[language]} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-end gap-2 mb-6">
                    <span className="text-3xl font-bold text-primary">฿{course.price.toLocaleString()}</span>
                    <span className="text-lg text-muted-foreground line-through mb-1">฿{(course.price * 1.5).toLocaleString()}</span>
                    <span className="text-sm text-red-500 font-medium mb-1 ml-auto">33% OFF</span>
                  </div>
                  
                  <Link href={`/booking/${course.id}`}>
                    <Button className="w-full h-12 text-lg font-bold mb-3 shadow-md hover:shadow-lg transition-all">
                      {t('buyNow')}
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full mb-6" onClick={() => handleAction("Added to cart")}>
                    {t('addToCart')}
                  </Button>
                  
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <div className="flex justify-between pb-2 border-b">
                      <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> {t('courseContent')}</div>
                      <span>24 Lessons</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b">
                      <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> {t('duration')}</div>
                      <span>{course.duration[language]}</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b">
                      <div className="flex items-center gap-2"><Globe className="h-4 w-4" /> Access</div>
                      <span>{t('lifetimeAccess')}</span>
                    </div>
                    <div className="flex justify-between">
                      <div className="flex items-center gap-2"><Check className="h-4 w-4" /> {t('certificate')}</div>
                      <span>Yes</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => handleAction("Shared")}>
                      <Share2 className="h-3 w-3 mr-1" /> Share
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-xs" onClick={() => handleAction("Liked")}>
                      <Heart className="h-3 w-3 mr-1" /> Like
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
