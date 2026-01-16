import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
import {Book, deleteBook, findAllBooks} from "../api/book";
import {useAuth} from "../hooks/useAuth"; // You'll need to create this API function


const BookTablePage = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const auth = useAuth();
    if (!auth.isAuthenticated) {
        navigate('/login');
        return;
    }


    // Fetch books from API
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);
                const data: any = await findAllBooks();
                setBooks(data.data);
                setError(null);
                setLoading(false);
            } catch (err: any) {
                setError(err.message);
                console.error('Failed to fetch books:', err);
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    // Helper function for availability status
    const getAvailabilityBadge = (availability: number) => {
        const styles: any = {
            high: 'bg-green-100 text-green-800',
            medium: 'bg-yellow-100 text-yellow-800',
            low: 'bg-red-100 text-red-800',
            out: 'bg-gray-100 text-gray-800'
        };

        let status: string;
        let style: string;

        if (availability > 6) {
            status = 'In Stock';
            style = styles.high;
        } else if (availability > 0) {
            status = 'Low Stock';
            style = styles.medium;
        } else if (availability === 0) {
            status = 'Out of Stock';
            style = styles.out;
        } else {
            status = 'Unknown';
            style = styles.low;
        }

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${style}`}>
                {status}
            </span>
        );
    };

    // Format date for display
    const formatDate = (date: string | Date) => {
        return new Date(date).toLocaleDateString();
    };

    // Handle navigation to add book page
    const handleAddBook = (): void => {
        navigate('/book');
    };

    // Handle edit book
    const handleEditBook = (bookId: string | number | undefined): void => {
        if (bookId) {
            navigate(`/book/${bookId}`);
        }
    };

    // Handle delete book (you'll need to implement the actual delete logic)
    const handleDeleteBook = async (bookId: string | undefined): Promise<void> => {
        if (bookId) {
            try {
                await deleteBook(bookId);
                // Refresh the books list
                const data: any = await findAllBooks();
                setBooks(data.data);
            } catch (err) {
                console.error('Failed to delete book:', err);
            }
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="p-6 max-w-6xl mx-auto">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading books...</span>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="p-6 max-w-6xl mx-auto">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error loading books</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate("/")}
                        className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="sm:flex sm:items-center sm:justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Books</h1>
                    <p className="text-sm text-gray-700">
                        Showing {books.length} books in inventory
                    </p>
                </div>
                <button onClick={handleAddBook} className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Book
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                    {/* Table Header */}
                    <thead className="bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            ID
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Title
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Author
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            ISBN
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Published Date
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Quantity
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Availability
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                        </th>
                    </tr>
                    </thead>
                    {/* Table Body */}
                    <tbody className="bg-white divide-y divide-gray-200">
                    {books.map((book: Book) => (
                        <tr key={book._id || book.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {book._id ? book._id.substring(0, 8) : book.id}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                {book.title}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                                {book.author}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {book.isbn}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {formatDate(book.publishedDate)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                                {book.quantity}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                                {book.availability}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {getAvailabilityBadge(book.availability)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                    onClick={() => handleEditBook(book._id || book.id)}
                                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => handleDeleteBook(book._id)}
                                    className="text-red-600 hover:text-red-900"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Optional: Pagination */}
            <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                    Showing <span className="font-medium">1</span> to{' '}
                    <span className="font-medium">{books.length}</span> of{' '}
                    <span className="font-medium">{books.length}</span> results
                </div>
                <div className="flex space-x-2">
                    <button className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-300">
                        Previous
                    </button>
                    <button className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookTablePage;