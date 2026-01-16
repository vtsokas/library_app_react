import {screen, mockUnauth, renderWithAuth, mockAuth} from '../../test/utils'
import { describe, it, vi, beforeEach, expect } from 'vitest'
import BookTablePage from "../../pages/BookTablePage";
import BookPage from "../../pages/BookPage";

beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('Books - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<BookTablePage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Loading books...')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('Books - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<BookTablePage />, mockUnauth)
        let elements: any[] = screen.queryAllByText('Loading books...')
        expect(elements.length == 0).toBeTruthy()
    })
})

describe('BookPage - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<BookPage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Add New Book')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('BookPage - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<BookPage />, mockUnauth)
        let elements: any[] = screen.queryAllByText('Add New Book')
        expect(elements.length == 0).toBeTruthy()
    })
})