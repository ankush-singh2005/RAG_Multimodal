import React, { useState } from 'react';
import { Video, Play, Clock, Eye, Mic, Tag, MoreVertical, Download, Share, Trash2 } from 'lucide-react';

interface VideoFile {
  id: string;
  name: string;
  size: number;
  duration?: number;
  status: string;
  progress: number;
  thumbnail?: string;
  keyFrames?: number;
  transcriptionLength?: number;
  uploadedAt: Date;
  tags?: string[];
  objects?: string[];
  transcriptPreview?: string;
}

interface VideoLibraryProps {
  videos: VideoFile[];
}

export const VideoLibrary: React.FC<VideoLibraryProps> = ({ videos }) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoFile | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const completedVideos = videos.filter(v => v.status === 'completed');

  if (completedVideos.length === 0) {
    return (
      <div className="text-center py-12">
        <Video className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No videos in library
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Processed videos will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Video Library ({completedVideos.length})
        </h3>
        <div className="flex items-center gap-2">
          <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
            <option>Sort by Upload Date</option>
            <option>Sort by Name</option>
            <option>Sort by Duration</option>
            <option>Sort by Size</option>
          </select>
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-gray-600 shadow-sm'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                <div className="bg-gray-400 rounded-sm"></div>
                <div className="bg-gray-400 rounded-sm"></div>
                <div className="bg-gray-400 rounded-sm"></div>
                <div className="bg-gray-400 rounded-sm"></div>
              </div>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-gray-600 shadow-sm'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <div className="space-y-1 w-4 h-4">
                <div className="bg-gray-400 h-1 rounded"></div>
                <div className="bg-gray-400 h-1 rounded"></div>
                <div className="bg-gray-400 h-1 rounded"></div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {completedVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt="Video thumbnail"
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                  {video.duration && formatDuration(video.duration)}
                </div>
                <div className="absolute top-2 right-2">
                  <button className="p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-all duration-200">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">
                    {video.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatFileSize(video.size)} • {new Date(video.uploadedAt || Date.now()).toLocaleDateString()}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                    <Eye className="h-3 w-3" />
                    <span>{video.keyFrames} frames</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                    <Mic className="h-3 w-3" />
                    <span>{Math.round((video.transcriptionLength || 0) / 100)}k chars</span>
                  </div>
                  <div className="flex items-center gap-1 text-purple-600 dark:text-purple-400">
                    <Tag className="h-3 w-3" />
                    <span>{video.tags?.length || 0} tags</span>
                  </div>
                </div>

                <div className="h-px bg-gray-200 dark:bg-gray-700"></div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-1">
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                      <Share className="h-4 w-4 text-gray-400" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                      <Download className="h-4 w-4 text-gray-400" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                      <Trash2 className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                    Indexed
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {completedVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="flex items-center space-x-4">
                <div className="relative flex-shrink-0">
                  <img
                    src={video.thumbnail}
                    alt="Video thumbnail"
                    className="w-24 h-16 rounded-lg object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-6 w-6 text-white opacity-75" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                    {video.name}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <span>{video.duration && formatDuration(video.duration)}</span>
                    <span>{formatFileSize(video.size)}</span>
                    <span>{new Date(video.uploadedAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                      <Eye className="h-3 w-3" />
                      {video.keyFrames} frames
                    </span>
                    <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <Mic className="h-3 w-3" />
                      {Math.round((video.transcriptionLength || 0) / 100)}k chars
                    </span>
                    <span className="flex items-center gap-1 text-purple-600 dark:text-purple-400">
                      <Tag className="h-3 w-3" />
                      {video.tags?.length || 0} tags
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                    <Share className="h-4 w-4 text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                    <Download className="h-4 w-4 text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200">
                    <MoreVertical className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Detail Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {selectedVideo.name}
                </h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedVideo.thumbnail}
                    alt="Video thumbnail"
                    className="w-full rounded-lg mb-4"
                  />
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                      <span className="font-medium">{selectedVideo.duration && formatDuration(selectedVideo.duration)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Size:</span>
                      <span className="font-medium">{formatFileSize(selectedVideo.size)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Key Frames:</span>
                      <span className="font-medium">{selectedVideo.keyFrames}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Transcription:</span>
                      <span className="font-medium">{selectedVideo.transcriptionLength} chars</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Processing Details</h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Detected Objects</h5>
                      <div className="flex flex-wrap gap-2">
                        {(selectedVideo.objects || ['Person', 'Screen', 'Interface']).map((object) => (
                          <span
                            key={object}
                            className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-xs"
                          >
                            {object}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Scene Tags</h5>
                      <div className="flex flex-wrap gap-2">
                        {(selectedVideo.tags || ['Video', 'Content']).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Transcript Preview</h5>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300">
                        "{selectedVideo.transcriptPreview || 'Transcript preview will be available after processing...'}"
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};