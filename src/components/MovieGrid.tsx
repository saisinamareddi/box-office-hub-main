import { MovieCard } from './MovieCard';
import { Movie } from '@/data/movies';
import { Film } from 'lucide-react';

interface MovieGridProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

export const MovieGrid = ({ movies, onMovieClick }: MovieGridProps) => {
  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Film className="w-16 h-16 text-muted-foreground/50 mb-4" />
        <h3 className="font-display text-xl font-semibold text-foreground mb-2">No Movies Found</h3>
        <p className="text-muted-foreground">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick(movie)}
          index={index}
        />
      ))}
    </div>
  );
};
