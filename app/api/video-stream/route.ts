import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const topic = searchParams.get('topic') || 'Demo';
  const style = searchParams.get('style') || 'modern';
  const duration = parseInt(searchParams.get('duration') || '15');
  const color = searchParams.get('color') || '#667eea';

  // Generate SVG-based animated video content
  const svg = `
    <svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect width="1080" height="1920" fill="url(#grad1)"/>

      <circle cx="540" cy="400" r="150" fill="white" opacity="0.1">
        <animate attributeName="r" values="150;200;150" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite"/>
      </circle>

      <text x="540" y="960" font-family="Arial, sans-serif" font-size="80" font-weight="bold" text-anchor="middle" fill="white" filter="url(#glow)">
        ${topic.toUpperCase()}
      </text>

      <text x="540" y="1100" font-family="Arial, sans-serif" font-size="40" text-anchor="middle" fill="white" opacity="0.9">
        Style: ${style}
      </text>

      <rect x="440" y="1500" width="200" height="8" fill="white" opacity="0.3" rx="4"/>
      <rect x="440" y="1500" width="200" height="8" fill="white" rx="4">
        <animate attributeName="width" values="0;200;0" dur="${duration}s" repeatCount="indefinite"/>
      </rect>

      <g opacity="0.6">
        <circle cx="200" cy="1700" r="20" fill="white">
          <animate attributeName="cy" values="1700;200;1700" dur="5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="880" cy="300" r="30" fill="white">
          <animate attributeName="cy" values="300;1600;300" dur="7s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-cache',
    },
  });
}
