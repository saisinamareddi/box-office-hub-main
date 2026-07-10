import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { SearchFilters } from '@/components/SearchFilters';
import { MovieGrid } from '@/components/MovieGrid';
import { MovieDetailModal } from '@/components/MovieDetailModal';
import { CollectionEstimator } from '@/components/CollectionEstimator';
import { InsightsSection } from '@/components/InsightsSection';
import { DiscussionSection } from '@/components/DiscussionSection';
import { Footer } from '@/components/Footer';
import { movies, Movie } from '@/data/movies';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch =
        searchQuery === '' ||
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.leadActors.some((actor) =>
          actor.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        movie.director.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLanguage =
        selectedLanguage === 'All' || movie.language === selectedLanguage;

      const matchesYear =
        selectedYear === 'All' || movie.releaseYear.toString() === selectedYear;

      return matchesSearch && matchesLanguage && matchesYear;
    });
  }, [searchQuery, selectedLanguage, selectedYear]);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>BoxOffice Intelligence - Indian Movie Box Office Data & Analytics</title>
        <meta
          name="description"
          content="Track Indian movie box office collections, budgets, verdicts, and ROI analysis. Real-time data for Bollywood, Tollywood, Kollywood films."
        />
        <meta
          name="keywords"
          content="Indian box office, Bollywood collection, movie budget, box office verdict, film ROI, Pushpa, Stree 2"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header activeSection={activeSection} setActiveSection={setActiveSection} />

        <main className="pt-16">
          {/* Hero Section - Always visible on home */}
          {(activeSection === 'home' || activeSection === 'movies') && (
            <>
              {activeSection === 'home' && <HeroSection />}

              {/* Movies Section */}
              <section className="py-16 px-4" id="movies">
                <div className="container mx-auto">
                  <div className="text-center mb-12 animate-fade-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
                    <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                      Latest <span className="text-gradient-gold">Releases</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                      Explore comprehensive box office data for the latest Indian cinema releases
                    </p>
                  </div>

                  <SearchFilters
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedLanguage={selectedLanguage}
                    setSelectedLanguage={setSelectedLanguage}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                  />

                  <div className="mt-10">
                    <MovieGrid movies={filteredMovies} onMovieClick={handleMovieClick} />
                  </div>
                </div>
              </section>
            </>
          )}

          {/* Estimator Section */}
          {activeSection === 'estimator' && <CollectionEstimator />}

          {/* Insights Section */}
          {activeSection === 'insights' && <InsightsSection />}

          {/* Discussion Section */}
          {activeSection === 'discussion' && <DiscussionSection />}
        </main>

        <Footer />

        <MovieDetailModal
          movie={selectedMovie}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </>
  );
};

export default Index;
