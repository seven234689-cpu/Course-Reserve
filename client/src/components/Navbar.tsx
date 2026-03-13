import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Menu, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage, Language } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const NavItems = () => (
    <>
      <Link href="/"><a className={`transition-all hover:text-primary font-medium text-base ${location === '/' ? 'text-primary' : 'text-foreground/80'}`}>{t('home')}</a></Link>
      <Link href="/courses"><a className={`transition-all hover:text-primary font-medium text-base ${location === '/courses' ? 'text-primary' : 'text-foreground/80'}`}>{t('courses')}</a></Link>
      <Link href="/instructors"><a className="transition-all hover:text-primary font-medium text-base text-foreground/80">{t('instructors')}</a></Link>
      <Link href="/blog"><a className="transition-all hover:text-primary font-medium text-base text-foreground/80">{t('blog')}</a></Link>
    </>
  );

  const LanguageSwitcher = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-secondary/80 rounded-full h-10 w-10">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Switch Language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setLanguage('th')} className={language === 'th' ? 'bg-secondary' : ''}>
          🇹🇭 ไทย (Thai)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('la')} className={language === 'la' ? 'bg-secondary' : ''}>
          🇱🇦 ລາວ (Lao)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('en')} className={language === 'en' ? 'bg-secondary' : ''}>
          🇺🇸 English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center px-4">
        <div className="mr-8 hidden md:flex">
          <Link href="/">
            <a className="flex items-center space-x-2 group">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
                <span className="text-white font-bold text-xl font-heading">LF</span>
              </div>
              <span className="hidden font-heading font-bold text-2xl sm:inline-block tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                LearnFlow
              </span>
            </a>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link href="/">
              <a className="flex items-center space-x-2 mb-8">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                   <span className="text-white font-bold text-sm">LF</span>
                </div>
                <span className="font-bold text-lg">LearnFlow</span>
              </a>
            </Link>
            <div className="flex flex-col gap-6 pl-2">
              <NavItems />
              <div className="flex gap-2 mt-4">
                <Button variant={language === 'th' ? 'default' : 'outline'} size="sm" onClick={() => setLanguage('th')}>TH</Button>
                <Button variant={language === 'la' ? 'default' : 'outline'} size="sm" onClick={() => setLanguage('la')}>LA</Button>
                <Button variant={language === 'en' ? 'default' : 'outline'} size="sm" onClick={() => setLanguage('en')}>EN</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <div className="hidden md:flex items-center space-x-8">
          <NavItems />
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="w-full max-w-xs hidden lg:block">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                type="search"
                placeholder={t('searchPlaceholder')}
                className="w-full bg-secondary/50 border-transparent focus:bg-background pl-10 h-10 rounded-full transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          
          <LanguageSwitcher />

          <Button variant="ghost" size="icon" className="relative hover:bg-secondary/80 rounded-full h-10 w-10">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background animate-pulse" />
          </Button>
          
          <Button variant="ghost" size="icon" className="hover:bg-secondary/80 rounded-full h-10 w-10">
            <User className="h-5 w-5" />
          </Button>
          
          <Button className="hidden sm:flex rounded-full px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            {t('login')}
          </Button>
        </div>
      </div>
    </nav>
  );
}
