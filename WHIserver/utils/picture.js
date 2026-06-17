function normalizePictureFilename(picture) {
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

function resolvePicture(picture, currentPicture) {
    const normalized = normalizePictureFilename(picture);
    if (normalized) {
        return normalized;
    }

    return normalizePictureFilename(currentPicture);
}

module.exports = { normalizePictureFilename, resolvePicture };
