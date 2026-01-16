import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
import {deleteRental, findAllRentals, Rental} from "../api/rental";
import {useAuth} from "../hooks/useAuth"; // You'll need to create this API function


const RentalTablePage = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    if (!auth.isAuthenticated) {
        navigate('/login');
        return;
    }
    const [rentals, setRentals] = useState<Rental[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    // Fetch rentals from API
    useEffect(() => {
        const fetchRentals = async () => {
            try {
                setLoading(true);
                const data: any = await findAllRentals();
                setRentals(data.data);
                setError(null);
                setLoading(false);
            } catch (err: any) {
                setError(err.message);
                console.error('Failed to fetch rentals:', err);
                setLoading(false);
            }
        };

        fetchRentals();
    }, []);

    // Helper function for rental status based on dates
    const getRentalStatus = (rentalFrom: string, rentalTo: string) => {
        const fromDate = new Date(rentalFrom);
        const toDate = new Date(rentalTo);
        const now = new Date();

        const styles: any = {
            active: 'bg-green-100 text-green-800',
            upcoming: 'bg-blue-100 text-blue-800',
            completed: 'bg-gray-100 text-gray-800',
            overdue: 'bg-red-100 text-red-800'
        };

        let status: string;
        let style: string;

        if (now > toDate) {
            status = 'Completed';
            style = styles.completed;
        } else if (now >= fromDate && now <= toDate) {
            status = 'Active';
            style = styles.active;
        } else if (now < fromDate) {
            status = 'Upcoming';
            style = styles.upcoming;
        } else {
            status = 'Unknown';
            style = styles.overdue;
        }

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${style}`}>
                {status}
            </span>
        );
    };

    // Format date for display
    const formatDate = (date: string | Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    // Calculate days remaining/overdue
    const getDaysInfo = (rentalTo: string) => {
        const toDate = new Date(rentalTo);
        const now = new Date();
        const diffTime = toDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 0) {
            return `${diffDays} days left`;
        } else if (diffDays === 0) {
            return 'Due today';
        } else {
            return `${Math.abs(diffDays)} days overdue`;
        }
    };

    // Handle navigation to add rental page
    const handleAddRental = (): void => {
        navigate('/rental');
    };

    // Handle edit rental
    const handleEditRental = (rentalId: string | number | undefined): void => {
        if (rentalId) {
            navigate(`/rental/${rentalId}`);
        }
    };

    // Handle delete rental
    const handleDeleteRental = async (rentalId: string | undefined): Promise<void> => {
        if (rentalId && window.confirm('Are you sure you want to delete this rental record?')) {
            try {
                await deleteRental(rentalId); // Implement your delete API call
                // Refresh the rentals list
                const data: any = await findAllRentals();
                setRentals(data.data);
            } catch (err) {
                console.error('Failed to delete rental:', err);
            }
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="p-6 max-w-6xl mx-auto">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading rentals...</span>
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
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="CurrentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error loading rentals</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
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
                    <h1 className="text-2xl font-bold text-gray-900">Rentals</h1>
                    <p className="text-sm text-gray-700">
                        Showing {rentals.length} rental records
                    </p>
                </div>
                <button onClick={handleAddRental} className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Rental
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
                            User
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Title
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Rental From
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Rental To
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Duration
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
                    {rentals.map((rental: Rental) => (
                        <tr key={rental._id || rental.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {rental._id ? rental._id.substring(0, 8) : rental.id}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                {rental.user}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                                {rental.title}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {formatDate(rental.rentalFrom)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {formatDate(rental.rentalTo)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                                {getDaysInfo(rental.rentalTo)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {getRentalStatus(rental.rentalFrom, rental.rentalTo)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                    onClick={() => handleEditRental(rental._id || rental.id)}
                                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                                    title="Edit Rental"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => handleDeleteRental(rental._id || rental.id)}
                                    className="text-red-600 hover:text-red-900"
                                    title="Delete Rental"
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

            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Total Rentals</div>
                    <div className="text-2xl font-bold text-gray-900">{rentals.length}</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Active Rentals</div>
                    <div className="text-2xl font-bold text-green-600">
                        {rentals.filter(r => getRentalStatus(r.rentalFrom, r.rentalTo).props.children === 'Active').length}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Upcoming</div>
                    <div className="text-2xl font-bold text-blue-600">
                        {rentals.filter(r => getRentalStatus(r.rentalFrom, r.rentalTo).props.children === 'Upcoming').length}
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Completed</div>
                    <div className="text-2xl font-bold text-gray-600">
                        {rentals.filter(r => getRentalStatus(r.rentalFrom, r.rentalTo).props.children === 'Completed').length}
                    </div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                    Showing <span className="font-medium">1</span> to{' '}
                    <span className="font-medium">{rentals.length}</span> of{' '}
                    <span className="font-medium">{rentals.length}</span> results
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

export default RentalTablePage;