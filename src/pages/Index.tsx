import { useState } from 'react';
import { Search, MapPin, Globe } from 'lucide-react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import ResultCard from '@/components/ResultCard';
import EmptyState from '@/components/EmptyState';
import { askLocation } from '@/services/search';

interface SearchResult {
    answer: string;
    query: string;
    location: {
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
    } | null;
}

const Index = () => {
    const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    // Mock search function - replace with your actual API call
    const handleSearch = async (query: string) => {
        setIsLoading(true);
        setHasSearched(true);

        try {
            const result = await askLocation(query);
            setSearchResult(result);
        } catch (error) {
            console.error(error);
            setSearchResult({
                answer: "Terjadi kesalahan saat mencari. Silakan coba lagi.",
                query,
                location: null,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearchDummy = async (query: string) => {
        setIsLoading(true);
        setHasSearched(true);

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            const mockResult: SearchResult = {
                answer: `Hasil pencarian untuk "${query}" - Monumen Nasional (Monas) adalah ikon Jakarta yang terletak di pusat kota.`,
                query,
                location: {
                    name: "Monumen Nasional, Jalan Medan Merdeka Utara, RW 02, Gambir, Jakarta Pusat, Daerah Khusus ibukota Jakarta, Jawa, 10110, Indonesia",
                    lat: "-6.1754024",
                    lon: "106.8271692",
                    type: "monument",
                    address: {
                        historic: "Monumen Nasional",
                        road: "Jalan Medan Merdeka Utara",
                        city_block: "RW 02",
                        neighbourhood: "Gambir",
                        suburb: "Gambir",
                        city: "Jakarta Pusat",
                        region: "Jawa",
                        postcode: "10110",
                        country: "Indonesia"
                    },
                    extratags: {
                        image: "https://upload.wikimedia.org/wikipedia/id/thumb/b/b1/Merdeka_Square_Monas_02.jpg/800px-Merdeka_Square_Monas_02.jpg",
                        description: "Monas adalah monumen nasional dan ikon arsitektural Jakarta, Indonesia. Tinggi monumen ini adalah 132 meter, terbuat dari marmer, dan merupakan bangunan bersejarah di Indonesia.",
                        opening_hours: "Tu-Su 08:00-16:00",
                        wikipedia: "id:Monumen Nasional",
                        start_date: "1975-07-12"
                    },
                    map_url: "https://www.openstreetmap.org/?mlat=-6.1754024&mlon=106.8271692#map=18/-6.1754024/106.8271692",
                    embed_iframe: '<iframe width="600" height="450" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://www.openstreetmap.org/export/embed.html?&marker=-6.1754024,106.8271692&layer=mapnik" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
                    nearby: [
                        {
                            type: "node",
                            id: 4255553992,
                            lat: -6.1769221,
                            lon: 106.8309481,
                            tags: {
                                name: "Station Cafe",
                                amenity: "restaurant",
                                cuisine: "indonesian;tea",
                                opening_hours: "Mo-Su 04:00-22:55",
                                phone: "+62 857 8055 3801",
                                addr_street: "Jalan Medan Merdeka Timur"
                            }
                        },
                        {
                            type: "node",
                            id: 6222912901,
                            lat: -6.1777223,
                            lon: 106.8309304,
                            tags: {
                                name: "BNI",
                                amenity: "bank"
                            }
                        },
                        {
                            type: "node",
                            id: 7314295444,
                            lat: -6.1772726,
                            lon: 106.8309629,
                            tags: {
                                name: "HokBen",
                                amenity: "fast_food",
                                cuisine: "japanese"
                            }
                        }
                    ]
                }
            };
            setSearchResult(mockResult);
        } catch (error) {
            setSearchResult({
                answer: "Terjadi kesalahan saat mencari. Silakan coba lagi.",
                query,
                location: null
            });
        } finally {
            setIsLoading(false);
        }
    };

    const onSearch = (query: string) => {
        const queryLowerCase = query.toLowerCase() || ""
        if (queryLowerCase === 'dummy search') {
            handleSearchDummy(query)
        } else {
            handleSearch(query)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <div className="relative">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

                <div className="relative container mx-auto px-4 py-12 lg:py-20">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4">
                            Map Search <span className="text-primary">AI</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Discover places, landmarks, and hidden gems with AI-powered map search
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="mb-12">
                        <SearchBar onSearch={onSearch} isLoading={isLoading} />
                    </div>

                    {/* Results */}
                    <div className="w-full">
                        {isLoading && (
                            <div className="text-center py-12">
                                <div className="inline-flex items-center gap-3 text-muted-foreground">
                                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                    <span className="text-lg">Searching for results...</span>
                                </div>
                            </div>
                        )}

                        {!isLoading && searchResult && searchResult.location && (
                            <ResultCard
                                answer={searchResult.answer}
                                query={searchResult.query}
                                location={searchResult.location}
                            />
                        )}

                        {!isLoading && searchResult && !searchResult.location && (
                            <EmptyState
                                message={searchResult.answer}
                                type="error"
                            />
                        )}

                        {!isLoading && !hasSearched && (
                            <EmptyState
                                message="Start by searching for any place, landmark, or address you're interested in. Our AI will provide detailed information along with interactive maps."
                                type="initial"
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            {!hasSearched && (
                <div className="border-t border-border bg-surface/30">
                    <div className="container mx-auto px-4 py-16">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                                Powered by Advanced AI
                            </h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                Get comprehensive location information with interactive maps and nearby recommendations
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center space-y-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
                                    <Search className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground">Smart Search</h3>
                                <p className="text-muted-foreground">
                                    Natural language search that understands your queries and finds exactly what you need
                                </p>
                            </div>

                            <div className="text-center space-y-4">
                                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto">
                                    <MapPin className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground">Interactive Maps</h3>
                                <p className="text-muted-foreground">
                                    High-quality embedded maps with precise location data and detailed information
                                </p>
                            </div>

                            <div className="text-center space-y-4">
                                <div className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center mx-auto">
                                    <Globe className="w-6 h-6 text-warning" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground">Global Coverage</h3>
                                <p className="text-muted-foreground">
                                    Comprehensive location data covering landmarks, businesses, and attractions worldwide
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Index;