/**
 * Header.jsx — Updated with improved accessibility, internal linking,
 * and SEO-friendly nav structure.
 */
import React, { useState, useEffect, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Clock, Globe2, ArrowRightLeft, Calendar, Moon, Code, Timer, Sun, Droplet, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const HeaderMenusTheme = React.lazy(() => import('./HeaderMenus.jsx').then((m) => ({ default: m.ThemeMenu })));
const HeaderMenusMobile = React.lazy(() => import('./HeaderMenus.jsx').then((m) => ({ default: m.MobileMenu })));

export default function Header({ settings, updateSetting }) {
  const location  = useLocation();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  // Radix menus load after idle (or on first click of the plain fallback
  // buttons, which then open) — keeps dialog/dropdown JS off first paint.
  const [menusReady, setMenusReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      if ('requestIdleCallback' in window) requestIdleCallback(() => setMenusReady(true), { timeout: 3000 });
      else setMenusReady(true);
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'World Clock',      path: '/world-clock',                icon: Globe2 },
    { name: 'Converter',        path: '/timezone-converter',         icon: ArrowRightLeft },
    { name: 'Meeting Planner',  path: '/meeting-planner',            icon: Calendar },
    { name: 'Time Difference',  path: '/time-difference-calculator', icon: Timer },
    { name: 'Hijri Calendar',   path: '/hijri-calendar',             icon: Moon },
    { name: 'Cities',           path: '/timezone',                   icon: MapPin },
  ];

  const themeOptions = [
    { value: 'dark',  label: 'Dark',  icon: Moon   },
    { value: 'light', label: 'Light', icon: Sun    },
    { value: 'ocean', label: 'Ocean', icon: Droplet },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b',
        scrolled
          ? 'bg-background/92 backdrop-blur-2xl border-border/70 shadow-sm shadow-black/10'
          : 'bg-background/90 border-transparent'
      )}
      role="banner"
    >
      <div className="container flex h-20 items-center justify-between gap-4">

        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="MyZoneTime — World Clock home">
          <img src="/logo-mark.svg" alt="MyZoneTime logo" title="MyZoneTime" width="44" height="44" className="h-11 w-11 rounded-2xl shadow-lg shadow-primary/20 transition-all duration-300 group-hover:scale-[1.04]" />
          <div className="space-y-0.5">
            <p className="font-semibold tracking-tight text-lg text-foreground">MyZoneTime</p>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground hidden sm:block">Global time tools</p>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors duration-200 relative py-2 uppercase tracking-[0.08em]',
                isActive(link.path)
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {link.name}
              {isActive(link.path) && (
                <span
                  className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}

          {/* Theme picker (Radix lazy-loaded; plain button until ready) */}
          {menusReady ? (
            <Suspense fallback={null}>
              <HeaderMenusTheme settings={settings} updateSetting={updateSetting} themeOptions={themeOptions} open={themeOpen} onOpenChange={setThemeOpen} />
            </Suspense>
          ) : (
            <Button variant="outline" size="sm" className="rounded-full px-4 py-2 border-border text-muted-foreground hover:text-foreground" aria-label="Choose color theme"
              onClick={() => { setMenusReady(true); setThemeOpen(true); }}>
              {themeOptions.find((o) => o.value === settings?.theme)?.label ?? 'Theme'}
            </Button>
          )}

          <Button asChild className="ml-2 rounded-full px-6 py-3 shadow-xl shadow-primary/15">
            <Link to="/world-clock">Get Started</Link>
          </Button>
        </nav>

        {/* ── Mobile hamburger ── */}
        <div className="lg:hidden">
          {menusReady ? (
            <Suspense fallback={null}>
              <HeaderMenusMobile settings={settings} updateSetting={updateSetting} themeOptions={themeOptions} navLinks={navLinks} isActive={isActive} open={mobileOpen} onOpenChange={setMobileOpen} />
            </Suspense>
          ) : (
            <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary" aria-label="Open navigation menu" aria-expanded={mobileOpen}
              onClick={() => { setMenusReady(true); setMobileOpen(true); }}>
              <Menu className="w-6 h-6" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
