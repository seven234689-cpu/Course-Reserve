import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Clock } from "lucide-react";
import { Course } from "@/lib/mockData";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { language, t } = useLanguage();

  return (
    <Card className="group overflow-hidden border-none shadow-sm transition-all hover:shadow-md bg-card">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title[language]}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm text-foreground font-medium">
            {course.category}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1 text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium text-foreground">{course.rating}</span>
            <span className="text-xs text-muted-foreground">({course.students})</span>
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
            <Clock className="h-3 w-3 mr-1" />
            {course.duration[language]}
          </div>
        </div>
        
        <h3 className="font-heading font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {course.title[language]}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {course.description[language]}
        </p>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
            {course.instructor[language].charAt(0)}
          </div>
          <span>{course.instructor[language]}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-5 pt-0 flex items-center justify-between">
        <div className="text-lg font-bold text-primary">
          ฿{course.price.toLocaleString()}
        </div>
        <Link href={`/course/${course.id}`}>
          <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
            {t('viewDetails')}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
