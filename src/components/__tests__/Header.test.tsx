import { screen, mockAuth, mockUnauth, renderWithAuth} from '../../test/utils'
import { describe, it, expect } from 'vitest'
import Header from "../Header";


describe('Header - Authenticated', () => {
    it('shows navigation links when authenticated', () => {
        renderWithAuth(<Header />, mockAuth)
        expect(screen.getByText('Home')).toBeInTheDocument()
        expect(screen.getByText('Users')).toBeInTheDocument()
        expect(screen.getByText('Books')).toBeInTheDocument()
        expect(screen.getByText('Rentals')).toBeInTheDocument()
    })
})

describe('Header - Unauthenticated', () => {
    it('hides navigation links when not authenticated', () => {
        renderWithAuth(<Header />, mockUnauth)
        expect(screen.queryByText('Home')).not.toBeInTheDocument()
        expect(screen.queryByText('Users')).not.toBeInTheDocument()
        expect(screen.queryByText('Books')).not.toBeInTheDocument()
        expect(screen.queryByText('Rentals')).not.toBeInTheDocument()
    })
})