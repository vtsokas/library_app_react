import { Route, Routes } from "react-router";
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from "sonner";

// import ProductListPage from "@/pages/ProductListPage.tsx";
// import ProductPage from "@/pages/ProductPage.tsx";
// import NotFoundPage from "@/pages/NotFoundPage.tsx";

import { AuthProvider } from "./context/AuthProvider.tsx";

import UserPage from "./pages/UserPage.tsx";
import BookPage from "./pages/BookPage.tsx";
import RentalPage from "./pages/RentalPage.tsx";

import HomePage from "./pages/HomePage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import Layout from "./components/Layout.tsx";
import UserTablePage from "./pages/UserTablePage.tsx";
import BookTablePage from "./pages/BookTablePage.tsx";
import RentalTablePage from "./pages/RentalTablePage.tsx";
// import ProtectedRoute from "@/components/ProtectedRoute.tsx";

function App() {


  return (
    <>
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route index element={<HomePage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="user" element={<UserPage/>} />
                        <Route path="book" element={<BookPage/>} />
                        <Route path="rental" element={<RentalPage/>} />
                        <Route path="user-table" element={<UserTablePage/>} />
                        <Route path="book-table" element={<BookTablePage/>} />
                        <Route path="rental-table" element={<RentalTablePage/>} />
                        <Route path="/book/:id" element={<BookPage />} />
                        <Route path="/rental/:id" element={<RentalPage />} />
                        <Route path="/user/:id" element={<UserPage />} />

                        {/*<Route path="products" element={<ProtectedRoute />}>*/}
                        {/*    <Route index element={<ProductListPage />} />*/}
                        {/*    <Route path="new" element={<ProductPage mode="create" />} />*/}
                        {/*    <Route*/}
                        {/*        path=":productId"*/}
                        {/*        element={<ProductPage mode="edit" />}*/}
                        {/*    />*/}
                        {/*</Route>*/}

                        {/*<Route path="*" element={<NotFoundPage />} />*/}
                    </Route>
                </Routes>
            </BrowserRouter>
            <Toaster richColors />
        </AuthProvider>
    </>
  )
}

export default App
