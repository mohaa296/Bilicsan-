import { useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, onSnapshot, doc, getDoc, deleteDoc } from 'firebase/firestore';
import { LayoutDashboard, Briefcase, ShoppingBag, TrendingUp, Trash2, Edit, User, Settings, Plus, DollarSign, MousePointer2, ShoppingCart, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  budget: number;
  status: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
}

interface AffiliateRequest {
  id: string;
  fullName: string;
  jobWanted: string;
  createdAt: any;
}

interface Earning {
  totalEarnings: number;
  affiliateClicks: number;
  sales: number;
}

export default function Dashboard() {
  const [userJobs, setUserJobs] = useState<Job[]>([]);
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const [userRequests, setUserRequests] = useState<AffiliateRequest[]>([]);
  const [earnings, setEarnings] = useState<Earning | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const userId = auth.currentUser.uid;

    // Fetch Earnings
    const earnUnsub = onSnapshot(doc(db, 'earnings', userId), (doc) => {
      if (doc.exists()) {
        setEarnings(doc.data() as Earning);
      }
    }, (error) => handleFirestoreError(error, OperationType.GET, `earnings/${userId}`));

    // Fetch Jobs
    const jobsQuery = query(collection(db, 'jobs'), where('authorId', '==', userId));
    const jobsUnsub = onSnapshot(jobsQuery, (snapshot) => {
      setUserJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Job[]);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'jobs'));

    // Fetch Products
    const productsQuery = query(collection(db, 'products'), where('sellerId', '==', userId));
    const productsUnsub = onSnapshot(productsQuery, (snapshot) => {
      setUserProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[]);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'products'));

    // Fetch Affiliate Requests
    const requestsQuery = query(collection(db, 'affiliateRequests'), where('userId', '==', userId));
    const requestsUnsub = onSnapshot(requestsQuery, (snapshot) => {
      setUserRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as AffiliateRequest[]);
      setLoading(false);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'affiliateRequests'));

    return () => {
      earnUnsub();
      jobsUnsub();
      productsUnsub();
      requestsUnsub();
    };
  }, []);

  const handleDeleteJob = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteDoc(doc(db, 'jobs', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `jobs/${id}`);
      }
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
      }
    }
  };

  const handleDeleteRequest = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      try {
        await deleteDoc(doc(db, 'affiliateRequests', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `affiliateRequests/${id}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Ku Soo Dhawaaw, {auth.currentUser?.displayName}!</h1>
          <p className="text-gray-600">Manage your jobs, products, and track your earnings.</p>
        </div>
        <div className="flex space-x-4">
          <Link to="/order-job" className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Shaqo Gali (Post Job)</span>
          </Link>
          <button className="bg-white text-gray-900 border border-gray-200 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">+12%</span>
          </div>
          <p className="text-gray-500 text-sm font-medium mb-1">Total Earnings</p>
          <h3 className="text-3xl font-bold text-gray-900">${earnings?.totalEarnings || 0}</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <MousePointer2 className="w-6 h-6" />
            </div>
            <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold">+5%</span>
          </div>
          <p className="text-gray-500 text-sm font-medium mb-1">Affiliate Clicks</p>
          <h3 className="text-3xl font-bold text-gray-900">{earnings?.affiliateClicks || 0}</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <span className="text-purple-600 bg-purple-50 px-3 py-1 rounded-full text-xs font-bold">+8%</span>
          </div>
          <p className="text-gray-500 text-sm font-medium mb-1">Total Sales</p>
          <h3 className="text-3xl font-bold text-gray-900">{earnings?.sales || 0}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* My Jobs Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Briefcase className="w-6 h-6 text-emerald-600" />
              <span>My Jobs</span>
            </h2>
            <Link to="/find-job" className="text-emerald-600 font-bold text-sm hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {userJobs.length > 0 ? userJobs.map(job => (
              <div key={job.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-emerald-200 transition-all">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{job.title}</h4>
                  <p className="text-gray-500 text-sm">${job.budget} • {job.status}</p>
                </div>
                <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleDeleteJob(job.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )) : (
              <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-200 text-center">
                <p className="text-gray-400">No jobs posted yet.</p>
              </div>
            )}
          </div>
        </section>

        {/* My Products Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <ShoppingBag className="w-6 h-6 text-emerald-600" />
              <span>My Products</span>
            </h2>
            <Link to="/affiliate" className="text-emerald-600 font-bold text-sm hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {userProducts.length > 0 ? userProducts.map(product => (
              <div key={product.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-emerald-200 transition-all">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{product.name}</h4>
                  <p className="text-gray-500 text-sm">${product.price}</p>
                </div>
                <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )) : (
              <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-200 text-center">
                <p className="text-gray-400">No products added yet.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Affiliate Requests Section */}
      <section className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
            <FileText className="w-6 h-6 text-emerald-600" />
            <span>My Affiliate Requests</span>
          </h2>
          <Link to="/affiliate-request" className="text-emerald-600 font-bold text-sm hover:underline">New Request</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userRequests.length > 0 ? userRequests.map(request => (
            <div key={request.id} className="bg-white p-6 rounded-2xl border border-gray-100 group hover:border-emerald-200 transition-all relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{request.fullName}</h4>
                  <p className="text-gray-500 text-xs">
                    {request.createdAt?.toDate ? new Date(request.createdAt.toDate()).toLocaleDateString() : 'Just now'}
                  </p>
                </div>
                <button onClick={() => handleDeleteRequest(request.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Job Wanted:</p>
                <p className="text-gray-700 text-sm line-clamp-2">{request.jobWanted}</p>
              </div>
            </div>
          )) : (
            <div className="col-span-full bg-white p-12 rounded-2xl border border-dashed border-gray-200 text-center">
              <p className="text-gray-400">No affiliate requests made yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
