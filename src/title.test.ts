import { describe, expect, it } from 'vitest';
import { APP_TITLE } from './title.ts';

describe('APP_TITLE', () => {
  it('names the app', () => {
    expect(APP_TITLE).toBe('Holo Snowman');
  });
});
