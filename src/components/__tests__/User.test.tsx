import {screen, mockUnauth, renderWithAuth, mockAuth} from '../../test/utils'
import { describe, it, vi, beforeEach, expect } from 'vitest'
import UserTablePage from "../../pages/UserTablePage";
import UserPage from "../../pages/UserPage";



beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('Users - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<UserTablePage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Loading users...')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('Users - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<UserTablePage/>, mockUnauth)
        let elements: any[] = screen.queryAllByText('Loading users...')
        expect(elements.length == 0).toBeTruthy()
    })
})

describe('UserPage - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<UserPage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Create New User')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('UserPage - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<UserPage />, mockUnauth)
        let elements: any[] = screen.queryAllByText('Create New User')
        expect(elements.length == 0).toBeTruthy()
    })
})