# Social Media Agent - Story Reel Creator

A powerful web application that creates stunning story reels and uploads them to multiple social media platforms including Instagram, Facebook, TikTok, and Twitter.

## Features

- 🎨 **AI-Powered Content Generation**: Create engaging story reels with customizable topics and styles
- 🌈 **Multiple Visual Styles**: Choose from Modern, Vibrant, Dark, Retro, and Neon themes
- ⏱️ **Flexible Durations**: Generate reels in 15s, 30s, or 60s formats
- 🚀 **Multi-Platform Upload**: Post to Instagram, Facebook, TikTok, and Twitter simultaneously
- 📱 **Responsive Design**: Beautiful gradient UI optimized for all devices
- 🎬 **Real-time Preview**: View your generated content before publishing

## Live Demo

Visit: **https://agentic-bcf14b37.vercel.app**

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Build

```bash
npm run build
npm start
```

## Configuration

To enable social media posting, create a `.env` file with your API credentials:

```env
# Instagram (via Facebook Graph API)
INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token

# Facebook
FACEBOOK_ACCESS_TOKEN=your_facebook_access_token

# TikTok
TIKTOK_ACCESS_TOKEN=your_tiktok_access_token

# Twitter/X
TWITTER_API_KEY=your_twitter_api_key
TWITTER_API_SECRET=your_twitter_api_secret
TWITTER_ACCESS_TOKEN=your_twitter_access_token
TWITTER_ACCESS_SECRET=your_twitter_access_secret
```

## How to Use

1. **Enter Content Topic**: Describe what your reel should be about (e.g., "Travel tips", "Fitness motivation")
2. **Select Visual Style**: Choose from 5 different aesthetic styles
3. **Pick Duration**: Select 15, 30, or 60 seconds
4. **Generate**: Click "Generate Reel" to create your content
5. **Preview**: Review your generated video
6. **Upload**: Post to any or all social media platforms with one click

## API Endpoints

### Generate Reel
```
POST /api/generate-reel
Body: { topic, style, duration }
```

### Upload to Platform
```
POST /api/upload
Body: { platform, videoUrl }
```

### Video Stream
```
GET /api/video-stream?topic=...&style=...&duration=...
```

## Technology Stack

- **Framework**: Next.js 14
- **UI**: React with Tailwind CSS
- **Icons**: React Icons
- **Styling**: Gradient-based modern design
- **Deployment**: Vercel

## Social Media Platform Support

| Platform | Status | Max Duration | Aspect Ratio |
|----------|--------|--------------|--------------|
| Instagram | ✅ | 60s | 9:16 |
| Facebook | ✅ | 240s | 9:16 |
| TikTok | ✅ | 60s | 9:16 |
| Twitter | ✅ | 140s | 16:9 |

## Features Roadmap

- [ ] AI-generated captions and hashtags
- [ ] Audio/music integration
- [ ] Advanced video effects and transitions
- [ ] Analytics dashboard
- [ ] Scheduling posts
- [ ] Multiple account management
- [ ] Batch video generation

## Architecture

```
app/
├── api/
│   ├── generate-reel/    # Video generation endpoint
│   ├── upload/           # Social media upload handler
│   └── video-stream/     # Dynamic video content
├── page.tsx              # Main UI component
├── layout.tsx            # App layout
└── globals.css           # Global styles

lib/
├── video-generator.ts    # Video creation logic
└── social-platforms.ts   # Social media integration
```

## Contributing

Contributions are welcome! This is a demonstration project showcasing social media automation capabilities.

## License

MIT

## Notes

- The application currently generates demo content. For production use, integrate with actual video generation services (e.g., FFmpeg, Canvas API, video editing libraries)
- Social media API credentials are required for actual posting
- Ensure compliance with each platform's API terms of service
