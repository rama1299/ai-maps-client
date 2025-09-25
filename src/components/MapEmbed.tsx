import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MapEmbedProps {
  embedIframe: string;
  mapUrl: string;
}

const MapEmbed = ({ embedIframe, mapUrl }: MapEmbedProps) => {
  return (
    <div className="space-y-4">
      <div className="map-container relative aspect-[4/3] w-[240px] md:w-full">
        <div 
          dangerouslySetInnerHTML={{ __html: embedIframe }}
          className="w-full h-full"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
      </div>
      
      <Button
        asChild
        className="w-full btn-gradient"
      >
        <a href={mapUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="w-4 h-4 mr-2" />
          View on OpenStreetMap
        </a>
      </Button>
    </div>
  );
};

export default MapEmbed;