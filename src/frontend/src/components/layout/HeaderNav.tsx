import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sparkles, ShoppingBag, Shirt } from 'lucide-react';
import { usePersonalization } from '../../personalization/PersonalizationProvider';

export function HeaderNav() {
  const navigate = useNavigate();
  const { isComplete } = usePersonalization();

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/assets/generated/luminera-logo.dim_512x256.png" 
              alt="LUMINERA" 
              className="h-8 w-auto"
            />
          </Link>

          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Catalog
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/recommendations">
                <Sparkles className="h-4 w-4 mr-2" />
                For You
                {isComplete && (
                  <span className="ml-1 h-2 w-2 rounded-full bg-primary animate-pulse" />
                )}
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/try-on">
                <Shirt className="h-4 w-4 mr-2" />
                Try On
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
