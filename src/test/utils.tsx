import { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import {BrowserRouter, MemoryRouter} from 'react-router-dom'
import {AuthProvider} from "../context/AuthProvider";
import {vi} from 'vitest'
import { AuthContext } from '../context/AuthContext';




const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
    return (
        <MemoryRouter>
            <AuthProvider>
                 {/* Add other providers as needed */}
                    {children}
            </AuthProvider>
        </MemoryRouter>
    )
}


// Mock auth context values
const mockAuth = {
    user: { id: '1', name: 'Test User', email: 'test@example.com' },
    login: vi.fn(),
    logout: vi.fn(),
    isLoading: false,
    isAuthenticated: true,
}

const mockUnauth = {
    user: null,
    login: vi.fn(),
    logout: vi.fn(),
    isLoading: false,
    isAuthenticated: false,
}

const customRender = (
    ui: ReactElement,
    options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options })

const renderWithAuth = (
    ui: React.ReactElement,
    authState: any
) => {
    return render(

            <AuthContext.Provider value={authState}>
                <BrowserRouter>
                {ui}
                </BrowserRouter>
            </AuthContext.Provider>

    )
}

export * from '@testing-library/react'
export { customRender as render }
export {mockUnauth, mockAuth, renderWithAuth}