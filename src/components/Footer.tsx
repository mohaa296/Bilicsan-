import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <img 
                src="https://picsum.photos/seed/bilicsan-logo/200/200" 
                alt="BILICSAN Logo" 
                className="w-12 h-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-bold tracking-tight">BILICSAN JOBS</span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Xor Ushaqayso – Work Freely & Earn Online. The leading platform for freelancers and affiliate marketers in Somalia and beyond.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/find-job" className="hover:text-emerald-500 transition-colors">Find Job</Link></li>
              <li><Link to="/order-job" className="hover:text-emerald-500 transition-colors">Order Job</Link></li>
              <li><Link to="/affiliate" className="hover:text-emerald-500 transition-colors">Affiliate Marketplace</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-emerald-500 transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-emerald-500 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} BILICSAN JOBS. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-emerald-500 transition-colors">Facebook</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Twitter</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
