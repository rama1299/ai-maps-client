import { Search, MapPin, AlertCircle } from 'lucide-react';

interface EmptyStateProps {
  message: string;
  type?: 'error' | 'empty' | 'initial';
}

const EmptyState = ({ message, type = 'empty' }: EmptyStateProps) => {
  const getIcon = () => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />;
      case 'initial':
        return <Search className="w-12 h-12 text-primary mx-auto mb-4" />;
      default:
        return <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />;
    }
  };

  const getBackgroundClass = () => {
    switch (type) {
      case 'error':
        return 'bg-destructive/5 border-destructive/20';
      case 'initial':
        return 'bg-primary/5 border-primary/20';
      default:
        return 'bg-surface border-border';
    }
  };

  return (
    <div className={`card-hover ${getBackgroundClass()} border rounded-2xl p-12 text-center`}>
      {getIcon()}
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {type === 'error' ? 'Search Error' : type === 'initial' ? 'Ready to Search' : 'No Results'}
      </h3>
      <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
        {message}
      </p>
      {type === 'initial' && (
        <div className="mt-6 text-sm text-muted-foreground">
          <p>Try searching for:</p>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            <span className="px-2 py-1 bg-muted rounded text-xs">Landmarks</span>
            <span className="px-2 py-1 bg-muted rounded text-xs">Restaurants</span>
            <span className="px-2 py-1 bg-muted rounded text-xs">Addresses</span>
            <span className="px-2 py-1 bg-muted rounded text-xs">Tourist spots</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmptyState;