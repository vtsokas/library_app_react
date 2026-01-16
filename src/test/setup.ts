import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

// Extend Vitest's expect with jest-dom matchers
expect.extend(matchers)

// // Mock window object
// const { window } = new (require('jsdom').JSDOM)()
// global['window'] = window
// global.document = window.document
// global.navigator = window.navigator

// Mock localStorage
// const localStorageMock = {
//     getItem: vi.fn(),
//     setItem: vi.fn(),
//     removeItem: vi.fn(),
//     clear: vi.fn(),
// }
// global.localStorage = localStorageMock as any

// Cleanup after each test
afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})