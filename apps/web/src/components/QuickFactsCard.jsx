import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Map, Clock, Coins, Globe2, Sun } from 'lucide-react';

export default function QuickFactsCard({ utcOffset, country, region, currency, timezone, observesDst }) {
  // Omit facts we don't have instead of rendering empty/"N/A" values.
  const facts = [
    { label: 'Country', value: country, icon: Globe },
    { label: 'Region', value: region, icon: Map },
    { label: 'UTC Offset', value: utcOffset, icon: Clock },
    { label: 'Currency', value: currency, icon: Coins },
    { label: 'Time zone', value: timezone, icon: Globe2 },
    { label: 'Daylight saving', value: observesDst === undefined ? undefined : (observesDst ? 'Yes — clocks change seasonally' : 'No — same offset year-round'), icon: Sun },
  ].filter((fact) => fact.value && fact.value !== 'N/A');

  if (!facts.length) return null;

  return (
    <Card className="w-full bg-card border-border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          Quick Facts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div key={fact.label} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50">
                <div className="p-2 bg-background rounded-lg text-primary" aria-hidden="true">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground font-medium">{fact.label}</dt>
                  <dd className="text-base font-semibold text-foreground">{fact.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </CardContent>
    </Card>
  );
}