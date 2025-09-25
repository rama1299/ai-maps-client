import { MapPin, Clock, Globe, Image as ImageIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import MapEmbed from './MapEmbed';
import NearbyList from './NearbyList';

interface Location {
  name: string;
  lat: string;
  lon: string;
  type: string;
  address: Record<string, string>;
  extratags: {
    image?: string;
    description?: string;
    opening_hours?: string;
    wikipedia?: string;
    start_date?: string;
    [key: string]: any;
  };
  map_url: string;
  embed_iframe: string;
  nearby: any[];
}

interface ResultCardProps {
  answer: string;
  query: string;
  location: Location;
}

const ResultCard = ({ answer, query, location }: ResultCardProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Answer */}
      <div className="card-hover bg-surface-elevated border border-border rounded-2xl p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div className="flex-1">
            <p className="text-foreground text-lg leading-relaxed">{answer}</p>
            <p className="text-muted-foreground text-sm mt-2">
              Search query: <span className="font-medium">"{query}"</span>
            </p>
          </div>
        </div>
      </div>

      {/* Location Details */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Column - Location Info */}
        <div className="space-y-6">
          {/* Location Header */}
          <div className="card-hover bg-surface border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              {location.extratags?.image && (
                <div className="flex-shrink-0">
                  <img
                    src={location.extratags.image}
                    alt={location.name}
                    className="w-20 h-20 object-cover rounded-lg border border-border"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                  {location.name}
                </h2>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="capitalize">
                    {location.type}
                  </Badge>
                  {location.extratags?.start_date && (
                    <Badge variant="outline">
                      Est. {location.extratags.start_date}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{location.lat}, {location.lon}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            {location.extratags?.description && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-muted-foreground leading-relaxed">
                  {location.extratags.description}
                </p>
              </div>
            )}

            {/* Additional Info */}
            <div className="mt-4 pt-4 border-t border-border space-y-2">
              {location.extratags?.opening_hours && (
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-success" />
                  <span className="text-foreground font-medium">Hours:</span>
                  <span className="text-muted-foreground">{location.extratags.opening_hours}</span>
                </div>
              )}
              
              {location.extratags?.wikipedia && (
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4 text-primary" />
                  <a
                    href={`https://wikipedia.org/wiki/${location.extratags.wikipedia.split(':')[1]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-hover transition-colors"
                  >
                    Wikipedia Article
                  </a>
                </div>
              )}
            </div>

            {/* Address */}
            <div className="mt-4 pt-4 border-t border-border">
              <h3 className="text-sm font-medium text-foreground mb-2">Address</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                {Object.entries(location.address).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="capitalize font-medium">{key.replace('_', ' ')}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nearby Places */}
          <div className="card-hover bg-surface border border-border rounded-2xl p-6">
            <NearbyList nearby={location.nearby} />
          </div>
        </div>

        {/* Right Column - Map */}
        <div className="card-hover bg-surface border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Location Map</h3>
          <MapEmbed
            embedIframe={location.embed_iframe}
            mapUrl={location.map_url}
          />
        </div>
      </div>
    </div>
  );
};

export default ResultCard;