import { useState, useEffect } from 'react';
import {deleteUser, findAllUsers} from "../api/user.ts";
import {useNavigate} from "react-router";
import {useAuth} from "../hooks/useAuth";

const UserTablePage = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    if (!auth.isAuthenticated) {
        navigate('/login');
        return;
    }
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);



    // Fetch users from API - using mock data for demonstration
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);


                const data: any = await findAllUsers();


                    setUsers(data.data);
                    setError(null);
                    setLoading(false);

            } catch (err: any) {
                setError(err.message);
                console.error('Failed to fetch users:', err);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Helper function for status badges
    const getStatusBadge = () => {
        const statuses = ['Active', 'Inactive', 'Pending'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

        const styles: any = {
            Active: 'bg-green-100 text-green-800',
            Inactive: 'bg-red-100 text-red-800',
            Pending: 'bg-yellow-100 text-yellow-800',
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[randomStatus]}`}>
        {randomStatus}
      </span>
        );
    };

    // Format address for display
    // const formatAddress = (address) => {
    //     return `${address.road}, ${address.area}`;
    // };

    // Format phone for display
    // const formatPhone = (phone) => {
    //     return `${phone.type}: ${phone.number}`;
    // };
    // Handle navigation to add user page
    const handleAddUser = (): void => {
        navigate('/user');
    };

    // Handle edit rental
    const handleEditUser = (userId: string | undefined): void => {
        if (userId) {
            navigate(`/user/${userId}`);
        }
    };

    // Handle delete rental
    const handleDeleteUser = async (userId: string | undefined): Promise<void> => {
        if (userId && window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(userId);
                // Refresh the rentals list
                const data: any = await findAllUsers();
                setUsers(data.data);
            } catch (err) {
                console.error('Failed to delete user:', err);
            }
        }
    };


    // Loading state
    if (loading) {
        return (
            <div className="p-6 max-w-6xl mx-auto">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading users...</span>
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
                            <h3 className="text-sm font-medium text-red-800">Error loading users</h3>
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
                    <h1 className="text-2xl font-bold text-gray-900">Users</h1>
                    <p className="text-sm text-gray-700">
                        Showing {users.length} registered users
                    </p>
                </div>
                <button onClick={handleAddUser} className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md">
                    Add User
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
                            Username
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Surname
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Address
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Phone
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
                    {users.map((user: any) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {user.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {user.username}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {user.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {user.surname}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {user.email}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                                <div className="flex flex-col">
                                    <span className="font-medium">{user.address?.area}</span>
                                    <span className="text-xs text-gray-500">{user.address?.road}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                                <div className="flex flex-col">
                                    <span className="font-medium">{user.phone?.type}</span>
                                    <span className="text-xs text-gray-500">{user.phone?.number}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                {getStatusBadge()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button onClick={() => handleEditUser(user._id || user.id)}
                                    className="text-indigo-600 hover:text-indigo-900 mr-3">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </button>
                                <button onClick={() => handleDeleteUser(user._id || user.id)}
                                        className="text-red-600 hover:text-red-900">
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
                    <span className="font-medium">{users.length}</span> of{' '}
                    <span className="font-medium">{users.length}</span> results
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

export default UserTablePage;