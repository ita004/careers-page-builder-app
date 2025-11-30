// ============================================
// VIDEO SECTION
// ============================================

import { Company, VideoSection as VideoSectionType } from '@/types';

interface VideoSectionProps {
  section: VideoSectionType;
  company: Company;
}

// Convert YouTube/Vimeo URL to embed URL
function getEmbedUrl(url: string): string | null {
  // YouTube
  const youtubeMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/
  );
  if (youtubeMatch) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

export function VideoSection({ section, company }: VideoSectionProps) {
  const { data } = section;
  const embedUrl = getEmbedUrl(data.videoUrl);

  if (!embedUrl) {
    return null;
  }

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: company.primary_color }}
          >
            {data.title}
          </h2>
          {data.description && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {data.description}
            </p>
          )}
        </div>

        {/* Video embed */}
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
          <iframe
            src={embedUrl}
            title={data.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
