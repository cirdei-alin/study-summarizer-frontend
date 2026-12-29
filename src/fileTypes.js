const DOCUMENT_TYPES = ['pdf', 'docx', 'txt']
const PHOTO_TYPES = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif']

export const ACCEPTED_FILES = [...DOCUMENT_TYPES, ...PHOTO_TYPES]
  .map((type) => `.${type}`)
  .join(',')

export function isPhoto(fileType) {
  return PHOTO_TYPES.includes(fileType.toLowerCase())
}
