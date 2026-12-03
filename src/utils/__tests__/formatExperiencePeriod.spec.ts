import { describe, it, expect } from 'vitest'

import { formatExperiencePeriod } from '../formatExperiencePeriod'

describe('formatExperiencePeriod', () => {
  it('formats a completed experience in Brazilian Portuguese', () => {
    expect(
      formatExperiencePeriod({
        start: '2026-01',
        end: '2026-07',
      }),
    ).toBe('jan. de 2026 — jul. de 2026')
  })

  it('formats an ongoing experience', () => {
    expect(
      formatExperiencePeriod({
        start: '2026-01',
        end: null,
      }),
    ).toBe('jan. de 2026 — Atual')
  })

  it('formats a completed experience in English', () => {
    expect(
      formatExperiencePeriod(
        {
          start: '2026-01',
          end: '2026-07',
        },
        'en-US',
      ),
    ).toBe('Jan 2026 — Jul 2026')
  })

  it('supports a localized present label', () => {
    expect(
      formatExperiencePeriod(
        {
          start: '2026-01',
          end: null,
        },
        'en-US',
        'Present',
      ),
    ).toBe('Jan 2026 — Present')
  })

  it('formats experiences spanning different years', () => {
    expect(
      formatExperiencePeriod({
        start: '2024-04',
        end: '2025-02',
      }),
    ).toBe('abr. de 2024 — fev. de 2025')
  })

  it('preserves the correct month across year boundaries', () => {
    expect(
      formatExperiencePeriod({
        start: '2025-12',
        end: '2026-01',
      }),
    ).toBe('dez. de 2025 — jan. de 2026')
  })

  it('supports experiences starting and ending in the same month', () => {
    expect(
      formatExperiencePeriod({
        start: '2026-01',
        end: '2026-01',
      }),
    ).toBe('jan. de 2026 — jan. de 2026')
  })
})