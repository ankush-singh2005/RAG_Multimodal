import React, { useState, useCallback } from 'react';
import { Upload, Video, FileVideo, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface VideoFile {
  id: string;
  name: string;
  size: number;
  duration?: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  thumbnail?: string;
  keyFrames?: number;
  transcriptionLength?: number;
  uploadedAt?: Date;
  tags?: string[];
  objects?: string[];
  transcriptPreview?: string;
  description?: string;
}

interface VideoUploadProps {
  onVideoProcessed: (video: VideoFile) => void;
}

export const VideoUpload: React.FC<VideoUploadProps> = ({ onVideoProcessed }) => {
  const [dragActive, setDragActive] = useState(false);
  const [videos, setVideos] = useState<VideoFile[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const processVideo = async (file: File): Promise<void> => {
    const videoId = `video_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newVideo: VideoFile = {
      id: videoId,
      name: file.name,
      size: file.size,
      status: 'uploading',
      progress: 0
    };

    setVideos(prev => [...prev, newVideo]);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setVideos(prev => prev.map(v => 
        v.id === videoId ? { ...v, progress: i } : v
      ));
    }

    // Start processing
    setVideos(prev => prev.map(v => 
      v.id === videoId ? { ...v, status: 'processing', progress: 0 } : v
    ));

    // Simulate processing stages
    const stages = [
      'Extracting key frames...',
      'Transcribing audio...',
      'Analyzing visual content...',
      'Creating embeddings...',
      'Indexing temporal data...'
    ];

    for (let i = 0; i < stages.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const progress = ((i + 1) / stages.length) * 100;
      setVideos(prev => prev.map(v => 
        v.id === videoId ? { ...v, progress } : v
      ));
    }

    // Complete processing
    const completedVideo: VideoFile = {
      id: videoId,
      name: file.name,
      size: file.size,
      duration: Math.floor(Math.random() * 600) + 60, // Random duration 1-10 minutes
      status: 'completed',
      progress: 100,
      thumbnail: `https://images.pexels.com/photos/${Math.floor(Math.random() * 9) + 1}/pexels-photo-${Math.floor(Math.random() * 9) + 1}.jpeg?auto=compress&cs=tinysrgb&w=400&h=225`,
      keyFrames: Math.floor(Math.random() * 50) + 20,
      transcriptionLength: Math.floor(Math.random() * 5000) + 1000,
      uploadedAt: new Date(),
      tags: generateVideoTags(file.name),
      objects: generateVideoObjects(file.name),
      transcriptPreview: generateTranscriptPreview(file.name),
      description: generateVideoDescription(file.name)
    };

    setVideos(prev => prev.map(v => 
      v.id === videoId ? completedVideo : v
    ));

    onVideoProcessed(completedVideo);
  };

  const generateVideoTags = (filename: string): string[] => {
    const baseTags = ['Video', 'Content'];
    const nameWords = filename.toLowerCase().replace(/\.[^/.]+$/, "").split(/[-_\s]+/);
    
    const contextualTags = [];
    if (nameWords.some(word => ['demo', 'presentation', 'tutorial'].includes(word))) {
      contextualTags.push('Demo', 'Tutorial', 'Presentation');
    }
    if (nameWords.some(word => ['meeting', 'conference', 'call'].includes(word))) {
      contextualTags.push('Meeting', 'Conference', 'Business');
    }
    if (nameWords.some(word => ['product', 'feature', 'app'].includes(word))) {
      contextualTags.push('Product', 'Features', 'Software');
    }
    if (nameWords.some(word => ['training', 'course', 'lesson'].includes(word))) {
      contextualTags.push('Training', 'Education', 'Learning');
    }
    
    return [...baseTags, ...contextualTags].slice(0, 6);
  };

  const generateVideoObjects = (filename: string): string[] => {
    const baseObjects = ['Person', 'Screen'];
    const nameWords = filename.toLowerCase();
    
    const contextualObjects = [];
    if (nameWords.includes('computer') || nameWords.includes('desktop')) {
      contextualObjects.push('Computer', 'Monitor', 'Keyboard');
    }
    if (nameWords.includes('phone') || nameWords.includes('mobile')) {
      contextualObjects.push('Phone', 'Mobile Device');
    }
    if (nameWords.includes('meeting') || nameWords.includes('office')) {
      contextualObjects.push('Table', 'Chair', 'Whiteboard');
    }
    
    return [...baseObjects, ...contextualObjects, 'Interface', 'Text'].slice(0, 5);
  };

  const generateTranscriptPreview = (filename: string): string => {
    const nameWords = filename.toLowerCase().replace(/\.[^/.]+$/, "");
    if (nameWords.includes('demo') || nameWords.includes('presentation')) {
      return "Welcome to this demonstration. Today we'll be showing you the key features and how to get started with our platform...";
    }
    if (nameWords.includes('meeting') || nameWords.includes('conference')) {
      return "Good morning everyone, thank you for joining today's meeting. Let's start by reviewing the agenda and key discussion points...";
    }
    if (nameWords.includes('tutorial') || nameWords.includes('training')) {
      return "In this tutorial, we'll walk through step by step how to use these features effectively. Let's begin with the basics...";
    }
    return "This video contains important information and demonstrations that will help you understand the key concepts and practical applications...";
  };

  const generateVideoDescription = (filename: string): string => {
    const nameWords = filename.toLowerCase().replace(/\.[^/.]+$/, "");
    if (nameWords.includes('demo')) return "Product demonstration showing key features and functionality";
    if (nameWords.includes('meeting')) return "Business meeting recording with discussion and presentations";
    if (nameWords.includes('tutorial')) return "Educational tutorial with step-by-step instructions";
    if (nameWords.includes('presentation')) return "Professional presentation with slides and explanations";
    return "Video content with visual and audio information for analysis";
  };

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    const videoFiles = files.filter(file => file.type.startsWith('video/'));

    for (const file of videoFiles) {
      await processVideo(file);
    }
  }, []);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      await processVideo(file);
    }
  };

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

  const getStatusIcon = (status: VideoFile['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return <Clock className="h-5 w-5 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-blue-400 bg-blue-50 dark:bg-blue-950/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="video/*"
          multiple
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
            {dragActive ? (
              <FileVideo className="h-8 w-8 text-white" />
            ) : (
              <Upload className="h-8 w-8 text-white" />
            )}
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {dragActive ? 'Drop videos here' : 'Upload Video Files'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Drag and drop your videos or click to browse
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Supports MP4, AVI, MOV, and other video formats
            </p>
          </div>
        </div>
      </div>

      {videos.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Processing Queue
          </h3>
          
          <div className="space-y-3">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {video.thumbnail ? (
                      <img
                        src={video.thumbnail}
                        alt="Video thumbnail"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                        <Video className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {video.name}
                      </h4>
                      {getStatusIcon(video.status)}
                    </div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {formatFileSize(video.size)}
                      {video.duration && ` • ${formatDuration(video.duration)}`}
                    </div>

                    {video.status !== 'completed' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
                          <span>
                            {video.status === 'uploading' ? 'Uploading...' : 'Processing...'}
                          </span>
                          <span>{Math.round(video.progress)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${video.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {video.status === 'completed' && (
                      <div className="flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-400">
                        <span>Key Frames: {video.keyFrames}</span>
                        <span>Transcription: {video.transcriptionLength} chars</span>
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          Ready for search
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};