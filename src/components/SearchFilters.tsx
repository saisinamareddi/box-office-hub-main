import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { languages, years } from '@/data/movies';

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
}

export const SearchFilters = ({
  searchQuery,
  setSearchQuery,
  selectedLanguage,
  setSelectedLanguage,
  selectedYear,
  setSelectedYear,
}: SearchFiltersProps) => {
  const hasFilters = searchQuery || selectedLanguage !== 'All' || selectedYear !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedLanguage('All');
    setSelectedYear('All');
  };

  return (
    <div className="space-y-4 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search movies, actors, directors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-4 h-12 bg-card border-border/50 focus:border-primary/50 text-foreground placeholder:text-muted-foreground rounded-xl"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-4 h-4" />
          <span>Language:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <Badge
              key={lang}
              variant={selectedLanguage === lang ? 'default' : 'outline'}
              className={`cursor-pointer transition-all ${
                selectedLanguage === lang
                  ? 'bg-primary text-primary-foreground shadow-gold'
                  : 'hover:bg-primary/10 hover:border-primary/50'
              }`}
              onClick={() => setSelectedLanguage(lang)}
            >
              {lang}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Year:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {years.map((year) => (
            <Badge
              key={year}
              variant={selectedYear === year ? 'default' : 'outline'}
              className={`cursor-pointer transition-all ${
                selectedYear === year
                  ? 'bg-primary text-primary-foreground shadow-gold'
                  : 'hover:bg-primary/10 hover:border-primary/50'
              }`}
              onClick={() => setSelectedYear(year)}
            >
              {year}
            </Badge>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasFilters && (
        <div className="flex justify-center">
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4 mr-1" />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};
