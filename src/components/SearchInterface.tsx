import React, { useState } from 'react';
import { Search, Filter, Clock, Eye, Mic, Tag, Video, Play } from 'lucide-react';

interface SearchResult {
  id: string;
  videoId: string;
  videoTitle: string;
  timestamp: number;
  duration: number;
  type: 'visual' | 'audio' | 'mixed';
  relevanceScore: number;
  thumbnail: string;
  description: string;
  tags: string[];
  transcript?: string;
  objects?: string[];
}

interface SearchInterfaceProps {
  videos: any[];
}

export const SearchInterface: React.FC<SearchInterfaceProps> = ({ videos }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'all' | 'visual' | 'audio'>('all');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const searchTypes = [
    { id: 'all', label: 'All Content', icon: Search },
    { id: 'visual', label: 'Visual Elements', icon: Eye },
    { id: 'audio', label: 'Audio/Speech', icon: Mic }
  ];

  const filters = ['Objects', 'People', 'Text', 'Scenes', 'Actions', 'Emotions'];

  const generateSearchResults = (query: string, videos: any[]): SearchResult[] => {
    const completedVideos = videos.filter(v => v.status === 'completed');
    if (completedVideos.length === 0) return [];

    const results: SearchResult[] = [];
    const queryLower = query.toLowerCase();

    completedVideos.forEach((video, videoIndex) => {
      // Check if query matches video name, tags, objects, or transcript
      const nameMatch = video.name.toLowerCase().includes(queryLower);
      const tagMatch = video.tags?.some((tag: string) => tag.toLowerCase().includes(queryLower));
      const objectMatch = video.objects?.some((obj: string) => obj.toLowerCase().includes(queryLower));
      const transcriptMatch = video.transcriptPreview?.toLowerCase().includes(queryLower);
      const descriptionMatch = video.description?.toLowerCase().includes(queryLower);

      if (nameMatch || tagMatch || objectMatch || transcriptMatch || descriptionMatch) {
        // Generate multiple results per video (different timestamps)
        const numResults = Math.min(3, Math.floor(Math.random() * 3) + 1);
        
        for (let i = 0; i < numResults; i++) {
          const timestamp = Math.floor(Math.random() * (video.duration || 300));
          const duration = Math.floor(Math.random() * 20) + 5;
          
          let relevanceScore = 0.5;
          let resultType: 'visual' | 'audio' | 'mixed' = 'mixed';
          let description = video.description || 'Video content segment';
          
          if (nameMatch) relevanceScore += 0.3;
          if (tagMatch) relevanceScore += 0.2;
          if (objectMatch) {
            relevanceScore += 0.25;
            resultType = 'visual';
            description = `Visual content showing ${video.objects?.join(', ')}`;
          }
          if (transcriptMatch) {
            relevanceScore += 0.25;
            resultType = 'audio';
            description = 'Audio segment with relevant speech content';
          }
          
          relevanceScore = Math.min(0.98, relevanceScore + Math.random() * 0.1);

          results.push({
            id: `${video.id}_${i}`,
            videoId: video.id,
            videoTitle: video.name,
            timestamp,
            duration,
            type: resultType,
            relevanceScore,
            thumbnail: video.thumbnail || `https://images.pexels.com/photos/${Math.floor(Math.random() * 9) + 1}/pexels-photo-${Math.floor(Math.random() * 9) + 1}.jpeg?auto=compress&cs=tinysrgb&w=400&h=225`,
            description,
            tags: video.tags || ['Video', 'Content'],
            transcript: transcriptMatch ? video.transcriptPreview : undefined,
            objects: video.objects || []
          });
        }
      }
    });

    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let filteredResults = generateSearchResults(query, videos).filter(result => {
      return searchType === 'all' || result.type === searchType || result.type === 'mixed';
    });

    setResults(filteredResults.sort((a, b) => b.relevanceScore - a.relevanceScore));
    setIsSearching(false);
  };

  const formatTimestamp = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTypeIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'visual':
        return <Eye className="h-4 w-4" />;
      case 'audio':
        return <Mic className="h-4 w-4" />;
      case 'mixed':
        return <Video className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: SearchResult['type']) => {
    switch (type) {
      case 'visual':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'audio':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'mixed':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search videos by content, objects, speech, or context..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Search in:</span>
              <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                {searchTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSearchType(type.id as any)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        searchType === type.id
                          ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                          : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleSearch}
              disabled={!query.trim() || isSearching}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-lg font-medium hover:from-purple-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Filter by:</span>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    setSelectedFilters(prev => 
                      prev.includes(filter)
                        ? prev.filter(f => f !== filter)
                        : [...prev, filter]
                    );
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    selectedFilters.includes(filter)
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Search Results ({results.length})
            </h3>
            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option>Sort by Relevance</option>
              <option>Sort by Timestamp</option>
              <option>Sort by Video</option>
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {results.map((result) => (
              <div
                key={result.id}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={result.thumbnail}
                    alt="Search result thumbnail"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs font-medium">
                    {formatTimestamp(result.timestamp)}
                  </div>
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getTypeColor(result.type)}`}>
                    {getTypeIcon(result.type)}
                    {result.type}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                      {result.videoTitle}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {result.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-xs text-gray-500">
                      Duration: {result.duration}s
                    </span>
                    <div className="ml-auto">
                      <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                        {Math.round(result.relevanceScore * 100)}% match
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {result.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                      >
                        <Tag className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {result.transcript && (
                    <div className="text-xs text-gray-600 dark:text-gray-400 italic">
                      "{result.transcript.substring(0, 80)}..."
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {query && results.length === 0 && !isSearching && (
        <div className="text-center py-12">
          <Search className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No results found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}

      {videos.length === 0 && (
        <div className="text-center py-12">
          <Video className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No videos to search
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Upload some videos first to start searching
          </p>
        </div>
      )}
    </div>
  );
};