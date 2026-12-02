import type { VideoRecord } from '@/data/videos';
import type { PdfEpisode } from '@/data/episodes';

export interface PlayableMediaItem {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  thumbnail: string | null;
  sourceUrl: string | null;
  resolvedEmbedUrl: string | null;
  embeddable: boolean;
  embedStatus: string;
  isReel: boolean;
  rank: number | null;
  episodeNumber: number | null;
  viewsDisplay: string | null;
  reachDisplay: string | null;
  reactionsDisplay: string | null;
  sharesDisplay: string | null;
  sourceFileLabel: string;
  alternateExcelUrl?: string | null;
}

export function videoRecordToPlayable(v: VideoRecord): PlayableMediaItem {
  return {
    id: v.id,
    title: v.title,
    subtitle: `الترتيب #${v.rank} في ملف الإكسل`,
    description: null,
    thumbnail: v.thumbnail,
    sourceUrl: v.sourceUrl,
    resolvedEmbedUrl: v.embeddable ? v.resolvedUrl ?? v.sourceUrl : null,
    embeddable: v.embeddable,
    embedStatus: v.embedStatus,
    isReel: v.isReel,
    rank: v.rank,
    episodeNumber: v.episodeNumber,
    viewsDisplay: v.viewsDisplay,
    reachDisplay: v.reachDisplay ?? null,
    reactionsDisplay: v.reactionsDisplay ?? null,
    sharesDisplay: v.sharesDisplay ?? null,
    sourceFileLabel: `${v.sourceFile} (صف ${v.sourceRow})`,
  };
}

export function pdfEpisodeToPlayable(ep: PdfEpisode): PlayableMediaItem {
  return {
    id: ep.id,
    title: ep.title,
    subtitle: `صفحة ${ep.pdfPage} من العرض الأصلي`,
    description: ep.description,
    thumbnail: ep.pdfImage || ep.thumbnail,
    sourceUrl: ep.sourceUrl,
    resolvedEmbedUrl: ep.embeddable ? ep.playableResolvedUrl : null,
    embeddable: ep.embeddable,
    embedStatus: ep.playableSource === 'pdf'
      ? 'embeddable_pdf'
      : ep.playableSource === 'excel-match'
      ? 'embeddable_via_excel_match'
      : 'unavailable',
    isReel: false,
    rank: ep.pdfOrder,
    episodeNumber: ep.episodeNumber,
    viewsDisplay: ep.viewsDisplay,
    reachDisplay: ep.reachDisplay,
    reactionsDisplay: ep.reactionsDisplay,
    sharesDisplay: ep.sharesDisplay,
    sourceFileLabel:
      ep.playableSource === 'excel-match'
        ? `تبسم 100....pdf (صفحة ${ep.pdfPage}) + رابط التشغيل المحدث من الإكسل`
        : `تبسم 100....pdf (صفحة ${ep.pdfPage})`,
    alternateExcelUrl: ep.matchedExcelUrl,
  };
}
