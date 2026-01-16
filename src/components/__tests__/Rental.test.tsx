import {screen, mockUnauth, renderWithAuth, mockAuth} from '../../test/utils'
import { describe, it, vi, beforeEach, expect } from 'vitest'
import RentalTablePage from "../../pages/RentalTablePage";
import RentalPage from "../../pages/RentalPage";



beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('Rentals - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<RentalTablePage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Loading rentals...')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('Rentals - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<RentalTablePage />, mockUnauth)
        let elements: any[] = screen.queryAllByText('Loading rentals...')
        expect(elements.length == 0).toBeTruthy()
    })
})

describe('RentalPage - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<RentalPage />, mockAuth)
        let elements: any[] = screen.queryAllByText('Create New Rental')
        expect(elements.length > 0).toBeTruthy()
    })
})

describe('RentalPage - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<RentalPage />, mockUnauth)
        let elements: any[] = screen.queryAllByText('Create New Rental')
        expect(elements.length == 0).toBeTruthy()
    })
})