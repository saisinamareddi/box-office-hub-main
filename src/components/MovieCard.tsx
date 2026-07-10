import { Movie, getVerdictVariant, calculateROI, formatCrores } from '@/data/movies';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Users, Calendar } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
  index?: number;
}

export const MovieCard = ({ movie, onClick, index = 0 }: MovieCardProps) => {
  const roi = calculateROI(movie.collectionWorldwide, movie.budget);
  const isProfit = roi > 0;
  const collectionPercentage = Math.min((movie.collectionWorldwide / movie.budget) * 100, 200);

  return (
    <div
      onClick={onClick}
      className="group glass-card rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-elevated hover:scale-[1.02] hover:border-primary/30 animate-fade-up opacity-0"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
    >
      {/* Poster Section */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Verdict Badge */}
        <div className="absolute top-3 right-3">
          <Badge variant={getVerdictVariant(movie.verdict)} className="shadow-lg">
            {movie.verdict}
          </Badge>
        </div>

        {/* Language Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="language">{movie.language}</Badge>
        </div>

        {/* Year Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-sm text-foreground/80">
          <Calendar className="w-3.5 h-3.5" />
          <span>{movie.releaseYear}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 space-y-3">
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {movie.title}
        </h3>

        {/* Actors */}
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Users className="w-3.5 h-3.5 text-primary" />
          <span className="line-clamp-1">{movie.leadActors.slice(0, 2).join(', ')}</span>
        </div>

        {/* Budget vs Collection Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Budget: {formatCrores(movie.budget)}</span>
            <span className="text-primary font-medium">{formatCrores(movie.collectionWorldwide)}</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                isProfit ? 'gradient-gold' : 'bg-destructive'
              }`}
              style={{ width: `${Math.min(collectionPercentage, 100)}%` }}
            />
          </div>
        </div>

        {/* ROI */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <span className="text-xs text-muted-foreground">ROI</span>
          <div className={`flex items-center gap-1 text-sm font-semibold ${isProfit ? 'text-success' : 'text-destructive'}`}>
            {isProfit ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{roi > 0 ? '+' : ''}{roi.toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
