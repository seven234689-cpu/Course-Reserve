import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/cool_abstract_background.png";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-background py-24 md:py-40">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Background" 
          className="h-full w-full object-cover opacity-30 blur-sm scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="max-w-3xl">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 mb-6 border border-primary/20 backdrop-blur-md">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                {t('platformBadge')}
              </span>
            </div>
            
            <h1 className="font-heading text-5xl font-bold tracking-tight text-foreground sm:text-7xl mb-8 leading-tight drop-shadow-xl">
              {t('heroTitle1')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                {t('heroTitle2')}
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl font-light">
              {t('heroDesc')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Link href="/courses">
                <Button size="lg" className="text-lg px-10 py-7 rounded-full shadow-[0_0_30px_-5px_var(--color-primary)] hover:shadow-[0_0_50px_-10px_var(--color-primary)] transition-all font-bold tracking-wide">
                  {t('startLearning')}
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-10 py-7 rounded-full border-2 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all font-medium">
                {t('viewRecommended')}
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground pt-8 border-t border-border/50">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden ring-2 ring-background/50">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-yellow-400 mb-1">
                  {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <p className="font-medium text-foreground">{t('trustedBy')}</p>
              </div>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
             {/* Decorative Elements */}
             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px]" />
             <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[100px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
