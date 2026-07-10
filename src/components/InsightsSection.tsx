import { movies, formatCrores, calculateROI } from '@/data/movies';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Trophy, Users, Zap, Target, BarChart3 } from 'lucide-react';

export const InsightsSection = () => {
  // Calculate insights
  const sortedByROI = [...movies].sort((a, b) => 
    calculateROI(b.collectionWorldwide, b.budget) - calculateROI(a.collectionWorldwide, a.budget)
  );

  const topPerformers = sortedByROI.slice(0, 5);
  const worstPerformers = sortedByROI.slice(-3).reverse();

  const totalCollection = movies.reduce((sum, m) => sum + m.collectionWorldwide, 0);
  const avgROI = movies.reduce((sum, m) => sum + calculateROI(m.collectionWorldwide, m.budget), 0) / movies.length;

  const blockbusters = movies.filter(m => m.verdict === 'Blockbuster' || m.verdict === 'Super Hit').length;
  const hitRate = (blockbusters / movies.length) * 100;

  // Actor stats (simplified)
  const actorStats = movies.reduce((acc, movie) => {
    movie.leadActors.forEach(actor => {
      if (!acc[actor]) {
        acc[actor] = { movies: 0, totalCollection: 0, hits: 0 };
      }
      acc[actor].movies++;
      acc[actor].totalCollection += movie.collectionWorldwide;
      if (['Blockbuster', 'Super Hit', 'Hit'].includes(movie.verdict)) {
        acc[actor].hits++;
      }
    });
    return acc;
  }, {} as Record<string, { movies: number; totalCollection: number; hits: number }>);

  const topActors = Object.entries(actorStats)
    .map(([name, stats]) => ({
      name,
      ...stats,
      hitRate: (stats.hits / stats.movies) * 100,
      avgCollection: stats.totalCollection / stats.movies,
    }))
    .filter(a => a.movies >= 2)
    .sort((a, b) => b.avgCollection - a.avgCollection)
    .slice(0, 5);

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Smart <span className="text-gradient-gold">Insights</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Data-driven analysis of box office trends, actor performance, and market patterns
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          <div className="glass-card p-6 rounded-xl text-center">
            <BarChart3 className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-2xl font-bold text-foreground">{formatCrores(totalCollection)}</p>
            <p className="text-sm text-muted-foreground">Total Collection</p>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
            <p className="text-2xl font-bold text-foreground">{avgROI > 0 ? '+' : ''}{avgROI.toFixed(0)}%</p>
            <p className="text-sm text-muted-foreground">Average ROI</p>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-2xl font-bold text-foreground">{blockbusters}</p>
            <p className="text-sm text-muted-foreground">Blockbusters</p>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <Target className="w-8 h-8 text-success mx-auto mb-3" />
            <p className="text-2xl font-bold text-foreground">{hitRate.toFixed(0)}%</p>
            <p className="text-sm text-muted-foreground">Hit Rate</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Top Performers */}
          <div className="glass-card p-6 rounded-xl animate-fade-up opacity-0" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Top Performers by ROI
            </h3>
            <div className="space-y-3">
              {topPerformers.map((movie, index) => {
                const roi = calculateROI(movie.collectionWorldwide, movie.budget);
                return (
                  <div key={movie.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <span className="w-6 h-6 gradient-gold rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{movie.title}</p>
                      <p className="text-xs text-muted-foreground">{movie.language}</p>
                    </div>
                    <span className="text-success font-bold">+{roi.toFixed(0)}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Worst Performers */}
          <div className="glass-card p-6 rounded-xl animate-fade-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-destructive" />
              Underperformers
            </h3>
            <div className="space-y-3">
              {worstPerformers.map((movie) => {
                const roi = calculateROI(movie.collectionWorldwide, movie.budget);
                return (
                  <div key={movie.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="w-6 h-6 bg-destructive/20 rounded-full flex items-center justify-center">
                      <span className="text-destructive text-xs">⚠</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{movie.title}</p>
                      <p className="text-xs text-muted-foreground">{movie.language}</p>
                    </div>
                    <span className="text-destructive font-bold">{roi.toFixed(0)}%</span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-4 pt-3 border-t border-border/50">
              Movies that failed to recover their production budget
            </p>
          </div>

          {/* Actor Performance */}
          <div className="glass-card p-6 rounded-xl animate-fade-up opacity-0" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Top Actors by Collection
            </h3>
            <div className="space-y-3">
              {topActors.map((actor, index) => (
                <div key={actor.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                  <span className="w-6 h-6 gradient-gold rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{actor.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{actor.movies} movies</span>
                      <span>•</span>
                      <span className="text-success">{actor.hitRate.toFixed(0)}% hit rate</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {formatCrores(actor.avgCollection)}/film
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
