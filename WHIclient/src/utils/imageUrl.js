const API_BASE = 'http://localhost:3600';

export function getImageUrl(picture) {
  if (!picture || typeof picture !== 'string') {
    return undefined;
  }

  const trimmed = picture.trim();
  if (!trimmed) {
    return undefined;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const filename = trimmed.split(/[/\\]/).pop();
  if (!filename) {
    return undefined;
  }

  return `${API_BASE}/images/${encodeURIComponent(filename)}`;
}

export function normalizePictureFilename(picture) {
  if (!picture || typeof picture !== 'string') {
    return '';
  }

  const trimmed = picture.trim();
  if (!trimmed) {
    return '';
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.split('/').pop() || '';
  }

  return trimmed.split(/[/\\]/).pop() || trimmed;
}

export function getImageUrlWithCacheBust(picture) {
  const url = getImageUrl(picture);
  if (!url) {
    return undefined;
  }

  const normalized = normalizePictureFilename(picture);
  return normalized ? `${url}?v=${encodeURIComponent(normalized)}` : url;
}

export function getBackgroundImageStyle(picture) {
  const imageUrl = getImageUrlWithCacheBust(picture);
  if (!imageUrl) {
    return {};
  }

  return { backgroundImage: `url("${imageUrl}")` };
}
