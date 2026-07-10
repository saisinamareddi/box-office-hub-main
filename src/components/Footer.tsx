import { Film, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 gradient-gold rounded-lg flex items-center justify-center shadow-gold">
                <Film className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">BoxOffice</h3>
                <p className="text-xs text-primary">Intelligence Platform</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              India's most trusted source for box office data, insights, and analysis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">All Movies</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Top Performers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Collection Estimator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Smart Insights</a></li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Languages</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Hindi</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Telugu</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tamil</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Malayalam</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 BoxOffice Intelligence Platform. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Data Sources</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
