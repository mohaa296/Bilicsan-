import { useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, deleteDoc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { LayoutDashboard, Briefcase, ShoppingBag, FileText, Trash2, CheckCircle, XCircle, Users, DollarSign, MousePointer2, ShoppingCart, ShieldAlert, Plus, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { Navigate } from 'react-router-dom';

const ADMIN_EMAIL = 'maxmaadcabdi197@gmail.com';

interface Job {
  id: string;
  title: string;
  budget: number;
  status: string;
  authorName: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  sellerName: string;
}

interface AffiliateRequest {
  id: string;
  fullName: string;
  gmail: string;
  country: string;
  city: string;
  age: number;
  jobWanted: string;
  createdAt: any;
}

export default function AdminDashboard() {
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [allRequests, setAllRequests] = useState<AffiliateRequest[]>([]);
  const [loading, setLoading] = useState(true);

  // Job Form State
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobBudget, setJobBudget] = useState('');
  const [jobCategory, setJobCategory] = useState('Technology');
  const [postingJob, setPostingJob] = useState(false);

  // Check if user is admin
  if (auth.currentUser?.email !== ADMIN_EMAIL) {
    return <Navigate to="/dashboard" />;
  }

  useEffect(() => {
    // Fetch All Jobs
    const jobsQuery = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
    const jobsUnsub = onSnapshot(jobsQuery, (snapshot) => {
      setAllJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Job[]);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'jobs'));

    // Fetch All Products
    const productsQuery = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const productsUnsub = onSnapshot(productsQuery, (snapshot) => {
      setAllProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[]);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'products'));

    // Fetch All Affiliate Requests
    const requestsQuery = query(collection(db, 'affiliateRequests'), orderBy('createdAt', 'desc'));
    const requestsUnsub = onSnapshot(requestsQuery, (snapshot) => {
      setAllRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as AffiliateRequest[]);
      setLoading(false);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'affiliateRequests'));

    return () => {
      jobsUnsub();
      productsUnsub();
      requestsUnsub();
    };
  }, []);

  const handleDeleteJob = async (id: string) => {
    if (window.confirm('Ma hubtaa inaad tirtirto shaqadan?')) {
      try {
        await deleteDoc(doc(db, 'jobs', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `jobs/${id}`);
      }
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Ma hubtaa inaad tirtirto alaabtan?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
      }
    }
  };

  const handleDeleteRequest = async (id: string) => {
    if (window.confirm('Ma hubtaa inaad tirtirto codsigan?')) {
      try {
        await deleteDoc(doc(db, 'affiliateRequests', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `affiliateRequests/${id}`);
      }
    }
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    setPostingJob(true);
    try {
      const jobData = {
        title: jobTitle,
        description: jobDescription,
        budget: Number(jobBudget),
        category: jobCategory,
        authorId: auth.currentUser.uid,
        authorName: auth.currentUser.displayName || 'Admin',
        status: 'open',
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'jobs'), jobData);
      
      // Reset form
      setJobTitle('');
      setJobDescription('');
      setJobBudget('');
      alert('Shaqada si guul leh ayaa loo soo dhigay!');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'jobs');
    } finally {
      setPostingJob(false);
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
      <div className="flex items-center space-x-4 mb-12">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Maamul guud ee website-ka BILICSAN.</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Jobs</p>
          <h3 className="text-3xl font-bold text-gray-900">{allJobs.length}</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Products</p>
          <h3 className="text-3xl font-bold text-gray-900">{allProducts.length}</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium mb-1">Affiliate Requests</p>
          <h3 className="text-3xl font-bold text-gray-900">{allRequests.length}</h3>
        </div>
      </div>

      <div className="space-y-12">
        {/* Post New Job Section */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <Plus className="w-6 h-6 text-emerald-600" />
            <span>Soo Dhig Shaqo Cusub (Post New Job)</span>
          </h2>
          <form onSubmit={handlePostJob} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Cinwaanka Shaqada (Job Title)</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="Tusaale: Website Developer"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Miisaaniyadda (Budget $)</label>
                <input
                  type="number"
                  required
                  value={jobBudget}
                  onChange={(e) => setJobBudget(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="Tusaale: 500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Qaybta (Category)</label>
              <select
                value={jobCategory}
                onChange={(e) => setJobCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              >
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Writing">Writing</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Faahfaahinta (Description)</label>
              <textarea
                required
                rows={4}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
                placeholder="Sharaxaad ka bixi shaqada..."
              />
            </div>
            <button
              type="submit"
              disabled={postingJob}
              className="w-full md:w-auto bg-emerald-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {postingJob ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Soo Dhig Shaqada (Post Job)</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Affiliate Requests Management */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <FileText className="w-6 h-6 text-emerald-600" />
            <span>Codsiyada Affiliate-ka (All Requests)</span>
          </h2>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-bottom border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Magaca</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Gmail</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Goobta</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Shaqada</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allRequests.map(request => (
                    <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{request.fullName}</p>
                        <p className="text-xs text-gray-400">Da'da: {request.age}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{request.gmail}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{request.country}, {request.city}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{request.jobWanted}</td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button onClick={() => handleDeleteRequest(request.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Jobs Management */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <Briefcase className="w-6 h-6 text-emerald-600" />
            <span>Shaqooyinka (All Jobs)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allJobs.map(job => (
              <div key={job.id} className="bg-white p-6 rounded-2xl border border-gray-100 group hover:border-emerald-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{job.title}</h4>
                    <p className="text-gray-500 text-xs">Posted by: {job.authorName}</p>
                  </div>
                  <button onClick={() => handleDeleteJob(job.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                  <span className="text-emerald-600 font-bold">${job.budget}</span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${job.status === 'open' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}>
                    {job.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Products Management */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-emerald-600" />
            <span>Alaabta (All Products)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map(product => (
              <div key={product.id} className="bg-white p-6 rounded-2xl border border-gray-100 group hover:border-emerald-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{product.name}</h4>
                    <p className="text-gray-500 text-xs">Seller: {product.sellerName}</p>
                  </div>
                  <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50">
                  <span className="text-emerald-600 font-bold">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
