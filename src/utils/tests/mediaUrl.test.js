import { describe, expect, it } from 'vitest';
import { mediaUrl } from '../mediaUrl';

const base = 'http://media.test/';

describe('mediaUrl', () => {
  it('replaces the host of absolute and relative upload URLs', () => {
    expect(mediaUrl('http://localhost:1338/uploads/a.jpg', base)).toBe(
      'http://media.test/uploads/a.jpg',
    );
    expect(mediaUrl('/uploads/a.jpg', base)).toBe('http://media.test/uploads/a.jpg');
  });

  it('replaces every host in a srcset', () => {
    expect(
      mediaUrl(
        'http://localhost:1338/uploads/a.webp 500w, http://localhost:1338/uploads/b.webp 750w',
        base,
      ),
    ).toBe(
      'http://media.test/uploads/a.webp 500w, http://media.test/uploads/b.webp 750w',
    );
  });

  it('leaves values alone when there is no base URL, and handles missing images', () => {
    expect(mediaUrl('http://x.test/uploads/a.jpg', '')).toBe(
      'http://x.test/uploads/a.jpg',
    );
    expect(mediaUrl(null, base)).toBeUndefined();
  });
});
