export function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  const hex = '0123456789abcdef';
  const uuid = Array.from({ length: 36 }, (_, index) => {
    if (index === 8 || index === 13 || index === 18 || index === 23) {
      return '-';
    }
    if (index === 14) {
      return '4';
    }
    if (index === 19) {
      return hex[(Math.random() * 16) & 0x3 | 0x8];
    }
    return hex[Math.floor(Math.random() * 16)];
  });

  return uuid.join('');
}
