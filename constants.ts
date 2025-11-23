/**
 * Regular expression patterns for name validation
 */
export const PATTERNS = {
  oneWord: /^[A-Za-zА-яёЁ-]+$/,
  twoWords: /^[A-Za-zА-яёЁ-]+ [A-Za-zА-яёЁ-]+$/,
  capitalizePattern: /(^|[-\s])([a-zа-яё])/g
} as const;

/**
 * Text templates for name suggestions
 */
export const TEXT_TEMPLATES = {
  fullName: 'Фамилия Имя Отчество',
  middleName: 'Отчество',
  firstName: 'Имя Отчество'
} as const;
