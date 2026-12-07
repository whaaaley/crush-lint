import { describe, expect, it } from 'vite-plus/test'
import plugin from './crush.plugin.ts'

describe('All Plugin Tests', () => {
  it('is named crush, the prefix its rules are configured under', () => {
    expect(plugin.meta?.name).toBe('crush')
  })
})
