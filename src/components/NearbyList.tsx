import { MapPin, Star, Clock, Phone } from 'lucide-react';

interface NearbyPlace {
  type: string;
  id: number;
  lat: number;
  lon: number;
  tags: {
    name?: string;
    amenity?: string;
    cuisine?: string;
    opening_hours?: string;
    phone?: string;
    addr_street?: string;
    [key: string]: any;
  };
}

interface NearbyListProps {
  nearby: NearbyPlace[];
}

const NearbyList = ({ nearby }: NearbyListProps) => {
  if (!nearby || nearby.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>No nearby places found</p>
      </div>
    );
  }

  const getAmenityColor = (amenity: string) => {
    const colors = {
      restaurant: 'bg-orange-500/20 text-orange-400',
      bank: 'bg-green-500/20 text-green-400',
      toilets: 'bg-blue-500/20 text-blue-400',
      atm: 'bg-purple-500/20 text-purple-400',
      fast_food: 'bg-red-500/20 text-red-400',
      default: 'bg-muted text-muted-foreground'
    };
    return colors[amenity as keyof typeof colors] || colors.default;
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground mb-4">Nearby Places</h3>
      <div className="nearby-scroll max-h-80 overflow-y-auto space-y-3 pr-2">
        {nearby.slice(0, 10).map((place, index) => (
          <div
            key={`${place.id}-${index}`}
            className="card-hover bg-surface border border-border rounded-lg p-4 space-y-2"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-foreground truncate">
                  {place.tags.name || `${place.tags.amenity || 'Place'} #${index + 1}`}
                </h4>
                {place.tags.amenity && (
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${getAmenityColor(place.tags.amenity)}`}>
                    {place.tags.amenity.replace('_', ' ')}
                  </span>
                )}
              </div>
              <div className="text-xs text-muted-foreground ml-2">
                {Math.round(place.lat * 10000) / 10000}, {Math.round(place.lon * 10000) / 10000}
              </div>
            </div>
            
            {place.tags.cuisine && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="w-3 h-3" />
                <span className="capitalize">{place.tags.cuisine.replace('_', ' ')}</span>
              </div>
            )}
            
            {place.tags.opening_hours && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span className="truncate">{place.tags.opening_hours}</span>
              </div>
            )}
            
            {place.tags.phone && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Phone className="w-3 h-3" />
                <span>{place.tags.phone}</span>
              </div>
            )}
            
            {place.tags.addr_street && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{place.tags.addr_street}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NearbyList;