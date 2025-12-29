'use client';

import { useState } from 'react';
import { FaInstagram, FaFacebook, FaTiktok, FaTwitter, FaMagic, FaDownload, FaVideo } from 'react-icons/fa';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('modern');
  const [duration, setDuration] = useState('15');
  const [generating, setGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadStatus, setUploadStatus] = useState<Record<string, string>>({});

  const handleGenerate = async () => {
    setGenerating(true);
    setVideoUrl('');
    setUploadStatus({});

    try {
      const response = await fetch('/api/generate-reel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style, duration }),
      });

      const data = await response.json();
      if (data.videoUrl) {
        setVideoUrl(data.videoUrl);
      }
    } catch (error) {
      console.error('Error generating reel:', error);
      alert('Failed to generate reel');
    } finally {
      setGenerating(false);
    }
  };

  const handleUpload = async (platform: string) => {
    if (!videoUrl) return;

    setUploadStatus(prev => ({ ...prev, [platform]: 'uploading' }));

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, videoUrl }),
      });

      const data = await response.json();
      setUploadStatus(prev => ({
        ...prev,
        [platform]: data.success ? 'success' : 'failed'
      }));
    } catch (error) {
      console.error(`Error uploading to ${platform}:`, error);
      setUploadStatus(prev => ({ ...prev, [platform]: 'failed' }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <FaVideo className="text-yellow-300" />
            Social Media Agent
          </h1>
          <p className="text-xl text-white/90">Create stunning story reels and upload to all platforms</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Creation Panel */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
              <FaMagic className="text-purple-600" />
              Create Your Reel
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Content Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Travel tips, Fitness motivation, Recipe..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Visual Style
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
                >
                  <option value="modern">Modern & Minimal</option>
                  <option value="vibrant">Vibrant & Colorful</option>
                  <option value="dark">Dark & Elegant</option>
                  <option value="retro">Retro & Vintage</option>
                  <option value="neon">Neon & Futuristic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration (seconds)
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
                >
                  <option value="15">15 seconds</option>
                  <option value="30">30 seconds</option>
                  <option value="60">60 seconds</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!topic || generating}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {generating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <FaMagic />
                    Generate Reel
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview & Upload Panel */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Preview & Upload</h2>

            {videoUrl ? (
              <div className="space-y-6">
                <div className="aspect-[9/16] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden shadow-lg">
                  <video
                    src={videoUrl}
                    controls
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex gap-3">
                  <a
                    href={videoUrl}
                    download
                    className="flex-1 bg-gray-700 text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <FaDownload />
                    Download
                  </a>
                </div>

                <div className="border-t-2 border-gray-200 pt-6">
                  <h3 className="font-bold text-gray-800 mb-4">Upload to Platforms</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'Instagram', icon: FaInstagram, color: 'from-purple-600 to-pink-600' },
                      { name: 'Facebook', icon: FaFacebook, color: 'from-blue-600 to-blue-700' },
                      { name: 'TikTok', icon: FaTiktok, color: 'from-black to-gray-800' },
                      { name: 'Twitter', icon: FaTwitter, color: 'from-sky-400 to-sky-600' },
                    ].map(({ name, icon: Icon, color }) => (
                      <button
                        key={name}
                        onClick={() => handleUpload(name.toLowerCase())}
                        disabled={uploadStatus[name.toLowerCase()] === 'uploading'}
                        className={`bg-gradient-to-r ${color} text-white font-semibold py-3 rounded-lg hover:opacity-90 disabled:opacity-50 transition-all duration-200 flex items-center justify-center gap-2`}
                      >
                        <Icon />
                        {uploadStatus[name.toLowerCase()] === 'uploading' && (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        )}
                        {uploadStatus[name.toLowerCase()] === 'success' && '✓'}
                        {uploadStatus[name.toLowerCase()] === 'failed' && '✗'}
                        {!uploadStatus[name.toLowerCase()] && name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-[9/16] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FaVideo className="text-6xl mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-semibold">Your reel will appear here</p>
                  <p className="text-sm mt-2">Enter a topic and click Generate</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { title: 'AI-Powered', desc: 'Intelligent content generation', icon: '🤖' },
            { title: 'Multi-Platform', desc: 'Upload to all major platforms', icon: '🌐' },
            { title: 'Customizable', desc: 'Multiple styles and durations', icon: '🎨' },
          ].map((feature, i) => (
            <div key={i} className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
