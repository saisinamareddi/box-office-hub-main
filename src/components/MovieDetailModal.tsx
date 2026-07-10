import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Movie, getVerdictVariant, calculateROI, calculateBreakeven, getCollectionSpeed, formatCrores } from '@/data/movies';
import { 
  X, TrendingUp, TrendingDown, Calendar, Users, Film, 
  Target, Zap, BarChart3, Info, CheckCircle2 
} from 'lucide-react';

interface MovieDetailModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export const MovieDetailModal = ({ movie, isOpen, onClose }: MovieDetailModalProps) => {
  if (!movie) return null;

  const roi = calculateROI(movie.collectionWorldwide, movie.budget);
  const breakeven = calculateBreakeven(movie.collectionWorldwide, movie.budget);
  const collectionSpeed = getCollectionSpeed(movie.collectionWorldwide, movie.daysInTheaters);
  const isProfit = roi > 0;

  const speedColors = {
    Fast: 'text-success',
    Medium: 'text-warning',
    Slow: 'text-destructive',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-card border-border/50 p-0">
        {/* Header with Poster Background */}
        <div className="relative h-64 overflow-hidden rounded-t-lg">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 bg-card/80 hover:bg-card border border-border/50"
          >
            <X className="w-5 h-5" />
          </Button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant={getVerdictVariant(movie.verdict)} className="text-sm">
                {movie.verdict}
              </Badge>
              <Badge variant="language">{movie.language}</Badge>
              {movie.languages.length > 1 && (
                <Badge variant="outline" className="border-border/50">
                  +{movie.languages.length - 1} Languages
                </Badge>
              )}
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground">{movie.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-lg text-center">
              <Calendar className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Release</p>
              <p className="font-semibold text-foreground">{movie.releaseDate}</p>
            </div>
            <div className="glass-card p-4 rounded-lg text-center">
              <Film className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Director</p>
              <p className="font-semibold text-foreground truncate">{movie.director}</p>
            </div>
            <div className="glass-card p-4 rounded-lg text-center">
              <Zap className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Release Type</p>
              <p className="font-semibold text-foreground">{movie.releaseType}</p>
            </div>
            <div className="glass-card p-4 rounded-lg text-center">
              <BarChart3 className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Days in Theaters</p>
              <p className="font-semibold text-foreground">{movie.daysInTheaters}</p>
            </div>
          </div>

          {/* Cast */}
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Lead Cast
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.leadActors.map((actor) => (
                <Badge key={actor} variant="secondary" className="text-sm">
                  {actor}
                </Badge>
              ))}
            </div>
          </div>

          {/* Genre */}
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-3">Genre</h3>
            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <Badge key={g} variant="outline" className="text-sm border-primary/30">
                  {g}
                </Badge>
              ))}
            </div>
          </div>

          {/* Box Office Performance */}
          <div className="glass-card p-5 rounded-xl space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Box Office Performance
            </h3>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                <p className="text-xl font-bold text-foreground">{formatCrores(movie.budget)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">India Collection</p>
                <p className="text-xl font-bold text-primary">{formatCrores(movie.collectionIndia)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">Worldwide</p>
                <p className="text-xl font-bold text-primary">{formatCrores(movie.collectionWorldwide)}</p>
              </div>
            </div>

            {/* Collection Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Budget Recovery</span>
                <span className={isProfit ? 'text-success' : 'text-destructive'}>{breakeven.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    isProfit ? 'gradient-gold' : 'bg-destructive'
                  }`}
                  style={{ width: `${Math.min(breakeven, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Smart Insights */}
          <div className="glass-card p-5 rounded-xl space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Smart Insights
            </h3>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">ROI</p>
                <div className={`flex items-center justify-center gap-1 text-lg font-bold ${isProfit ? 'text-success' : 'text-destructive'}`}>
                  {isProfit ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{roi > 0 ? '+' : ''}{roi.toFixed(0)}%</span>
                </div>
              </div>
              <div className="text-center p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Collection Speed</p>
                <p className={`text-lg font-bold ${speedColors[collectionSpeed]}`}>{collectionSpeed}</p>
              </div>
              <div className="text-center p-3 bg-secondary/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Avg/Day</p>
                <p className="text-lg font-bold text-foreground">
                  {formatCrores(movie.collectionWorldwide / movie.daysInTheaters)}
                </p>
              </div>
            </div>
          </div>

          {/* Data Confidence */}
          <div className="glass-card p-5 rounded-xl">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              Data Transparency
            </h3>
            
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm text-muted-foreground">Confidence Level:</span>
              <Badge 
                variant={movie.confidenceLevel === 'High' ? 'hit' : movie.confidenceLevel === 'Medium' ? 'average' : 'flop'}
              >
                {movie.confidenceLevel}
              </Badge>
            </div>

            {movie.collectionRange && (
              <p className="text-sm text-muted-foreground mb-4">
                Collection Range: {formatCrores(movie.collectionRange.min)} - {formatCrores(movie.collectionRange.max)}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {movie.dataSources.map((source) => (
                <div key={source} className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                  <CheckCircle2 className="w-3 h-3 text-success" />
                  {source}
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
