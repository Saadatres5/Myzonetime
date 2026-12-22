/**
 * HeaderMenus.jsx — Radix theme dropdown + mobile sheet.
 * Split out of Header.jsx and lazy-loaded after idle/first interaction so
 * the Radix dialog/dropdown code (~40KB gzip) is not in the initial bundle
 * of every page; Header renders identical plain buttons until this loads.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuRadioGroup, DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export function ThemeMenu({ settings, updateSetting, themeOptions, open, onOpenChange }) {
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full px-4 py-2 border-border text-muted-foreground hover:text-foreground"
          aria-label="Choose color theme"
        >
          {themeOptions.find((o) => o.value === settings?.theme)?.label ?? 'Theme'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[12rem]">
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={settings?.theme} onValueChange={(v) => updateSetting('theme', v)}>
          {themeOptions.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              <option.icon className="h-4 w-4 text-primary mr-2" aria-hidden="true" />
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function MobileMenu({ settings, updateSetting, themeOptions, navLinks, isActive, open, onOpenChange }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-primary/10 hover:text-primary"
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          <Menu className="w-6 h-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] border-l-border bg-background/95 backdrop-blur-2xl overflow-y-auto">
        <SheetTitle className="mb-8 flex items-center gap-3 text-lg font-semibold text-foreground">
          <Clock className="w-5 h-5 text-primary" aria-hidden="true" /> Navigation
        </SheetTitle>

        <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
          {[{ name: 'Home', path: '/', icon: Clock }, ...navLinks].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200',
                isActive(link.path)
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
              )}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              <link.icon className="w-5 h-5" aria-hidden="true" />
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Theme section in mobile */}
        <div className="mt-6 rounded-[1.75rem] border border-border/60 bg-card/80 p-4 text-sm text-muted-foreground">
          <p className="mb-3 uppercase tracking-[0.26em] text-[0.65rem] font-semibold text-muted-foreground">Theme</p>
          <div className="grid gap-2">
            {themeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => { updateSetting('theme', option.value); onOpenChange(false); }}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl px-4 py-3 transition-colors text-left',
                  settings?.theme === option.value
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-muted/40 text-foreground'
                )}
              >
                <option.icon className="w-4 h-4" aria-hidden="true" />
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
