import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingUp, IndianRupee, Calendar } from 'lucide-react';
import { formatCrores } from '@/data/movies';

export const CollectionEstimator = () => {
  const [days, setDays] = useState(30);
  const [avgPerDay, setAvgPerDay] = useState(10);
  const [budget, setBudget] = useState(200);

  const estimatedCollection = days * avgPerDay;
  const roi = ((estimatedCollection - budget) / budget) * 100;
  const breakeven = (estimatedCollection / budget) * 100;
  const isProfit = roi > 0;

  const getVerdict = () => {
    if (roi >= 100) return { text: 'Blockbuster', color: 'text-primary' };
    if (roi >= 50) return { text: 'Super Hit', color: 'text-success' };
    if (roi >= 25) return { text: 'Hit', color: 'text-success' };
    if (roi >= 0) return { text: 'Average', color: 'text-warning' };
    if (roi >= -25) return { text: 'Below Average', color: 'text-warning' };
    if (roi >= -50) return { text: 'Flop', color: 'text-destructive' };
    return { text: 'Disaster', color: 'text-destructive' };
  };

  const verdict = getVerdict();

  return (
    <section className="py-16 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Collection <span className="text-gradient-gold">Estimator</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Predict movie collections based on average daily earnings and theatrical run
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="flex items-center gap-2 text-foreground">
                  <IndianRupee className="w-4 h-4 text-primary" />
                  Budget (in Crores)
                </Label>
                <Input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="h-12 bg-secondary/50 border-border/50 text-foreground"
                  min={0}
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center justify-between text-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Days in Theaters
                  </span>
                  <span className="text-primary font-semibold">{days} days</span>
                </Label>
                <Slider
                  value={[days]}
                  onValueChange={([val]) => setDays(val)}
                  min={7}
                  max={100}
                  step={1}
                  className="py-4"
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center justify-between text-foreground">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    Avg Collection/Day
                  </span>
                  <span className="text-primary font-semibold">{formatCrores(avgPerDay)}</span>
                </Label>
                <Slider
                  value={[avgPerDay]}
                  onValueChange={([val]) => setAvgPerDay(val)}
                  min={0.5}
                  max={50}
                  step={0.5}
                  className="py-4"
                />
              </div>
            </div>

            {/* Results */}
            <div className="glass-card rounded-xl p-6 bg-secondary/30 space-y-6">
              <h3 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                Estimation Results
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Estimated Collection</span>
                  <span className="text-2xl font-bold text-primary">{formatCrores(estimatedCollection)}</span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">Budget Recovery</span>
                  <span className={`text-lg font-semibold ${isProfit ? 'text-success' : 'text-destructive'}`}>
                    {breakeven.toFixed(0)}%
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-muted-foreground">ROI</span>
                  <span className={`text-lg font-semibold ${isProfit ? 'text-success' : 'text-destructive'}`}>
                    {roi > 0 ? '+' : ''}{roi.toFixed(0)}%
                  </span>
                </div>

                <div className="flex justify-between items-center py-3">
                  <span className="text-muted-foreground">Predicted Verdict</span>
                  <span className={`text-xl font-bold ${verdict.color}`}>{verdict.text}</span>
                </div>
              </div>

              {/* Collection Bar */}
              <div className="space-y-2">
                <div className="h-4 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isProfit ? 'gradient-gold' : 'bg-destructive'
                    }`}
                    style={{ width: `${Math.min(breakeven, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>₹0</span>
                  <span>Budget: {formatCrores(budget)}</span>
                  <span>{formatCrores(budget * 2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
