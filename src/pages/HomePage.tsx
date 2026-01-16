import {useEffect, useState} from "react";
import {useAuth} from "../hooks/useAuth";
import {useNavigate} from "react-router";
import {findAllRentals, Rental} from "../api/rental";

const HomePage = () => {
  useEffect(() => {
    document.title = "Library App Homepage";
  }, []);

  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
  }

  const navigate = useNavigate();
  const auth = useAuth();
  if (!auth.isAuthenticated) {
    navigate('/login');
    return;
  }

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
    <>
      <h1 className="text-2xl font-bold text-center mt-8">Home Page</h1>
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
    </>
  );
};

export default HomePage;
