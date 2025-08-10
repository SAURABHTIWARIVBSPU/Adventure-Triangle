import { UserButton } from '@clerk/clerk-react';
import {
  FaHome, FaTasks, FaCalendarAlt, FaUsers, FaMoneyCheckAlt, FaStar, FaShieldAlt, FaChartBar, FaBullhorn, FaCog, FaLifeRing, FaRocket, FaChevronLeft, FaChevronRight, FaPlus, FaChevronDown, FaChevronUp, FaEnvelope, FaEdit, FaImage, FaTag, FaSync, FaUserCheck, FaFilePdf, FaFileCsv, FaComment, FaReply, FaAward, FaBell, FaWallet, FaHistory, FaCreditCard, FaCheckCircle, FaExclamationTriangle, FaUserFriends, FaGlobe, FaChartLine, FaGift, FaPercent, FaUserCog, FaUniversity, FaBellSlash, FaUsersCog, FaQuestionCircle, FaHeadset, FaDownload, FaWhatsapp, FaSlack, FaRobot, FaSmile, FaLeaf, FaTrophy, FaUpload
} from 'react-icons/fa';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from "../../context/OnboardingContext";
import PayoutSetup from './PayoutSetup';
import EarningsDashboard from './EarningsDashboard';
import { useUser } from '@clerk/clerk-react';
import AdminDashboard from './AdminDashboard';
import PartnerCard from './PartnerCard';

const sidebarItems = [
  {
    label: 'Overview',
    icon: <FaHome />,
    subMenu: [
      { label: 'Quick Stats', icon: <FaChartLine /> },
      { label: 'Notifications', icon: <FaBell /> },
      { label: 'Ratings/Reviews Summary', icon: <FaStar /> },
    ],
  },
  {
    label: 'Activity Management',
    icon: <FaTasks />,
    subMenu: [
      { label: 'Add/Edit/Delete Activities', icon: <FaEdit /> },
      { label: 'Upload Media', icon: <FaImage /> },
      { label: 'Set Pricing', icon: <FaTag /> },
      { label: 'Availability Calendar', icon: <FaCalendarAlt /> },
      { label: 'Tags & Types', icon: <FaTag /> },
    ],
  },
  {
    label: 'Bookings & Schedule',
    icon: <FaCalendarAlt />,
    subMenu: [
      { label: 'Upcoming Bookings', icon: <FaCalendarAlt /> },
      { label: 'Booking Details', icon: <FaUserCheck /> },
      { label: 'Status', icon: <FaSync /> },
      { label: 'Rebooking/Rescheduling', icon: <FaEdit /> },
      { label: 'Export PDF/CSV', icon: <FaFilePdf /> },
    ],
  },
  {
    label: 'Customer Interaction',
    icon: <FaUsers />,
    subMenu: [
      { label: 'Messaging Inbox', icon: <FaEnvelope /> },
      { label: 'Pre/Post Booking Questions', icon: <FaQuestionCircle /> },
      { label: 'Auto-response Templates', icon: <FaReply /> },
    ],
  },
  {
    label: 'Payouts & Earnings',
    icon: <FaMoneyCheckAlt />,
    subMenu: [
      { label: 'Total Earnings', icon: <FaWallet /> },
      { label: 'Transaction History', icon: <FaHistory /> },
      { label: 'Payout Schedule', icon: <FaCreditCard /> },
      { label: 'Payment Gateway', icon: <FaCreditCard /> },
    ],
  },
  {
    label: 'Reviews & Feedback',
    icon: <FaStar />,
    subMenu: [
      { label: 'View Reviews', icon: <FaComment /> },
      { label: 'Respond to Feedback', icon: <FaReply /> },
      { label: 'Request a Review', icon: <FaEnvelope /> },
      { label: 'Analytics', icon: <FaChartBar /> },
    ],
  },
  {
    label: 'Safety & Certification Uploads',
    icon: <FaShieldAlt />,
    subMenu: [
      { label: 'Upload Licenses', icon: <FaUpload /> },
      { label: 'Set Expiry Dates', icon: <FaCalendarAlt /> },
      { label: 'Badge System', icon: <FaAward /> },
    ],
  },
  {
    label: 'Analytics & Insights',
    icon: <FaChartBar />,
    subMenu: [
      { label: 'Most Booked Activities', icon: <FaChartLine /> },
      { label: 'User Demographics', icon: <FaUserFriends /> },
      { label: 'Performance Over Time', icon: <FaChartLine /> },
      { label: 'Competitor Benchmarks', icon: <FaTrophy /> },
    ],
  },
  {
    label: 'Promotions & Featured Listings',
    icon: <FaBullhorn />,
    subMenu: [
      { label: 'Apply for Feature', icon: <FaGift /> },
      { label: 'Create Discount Codes', icon: <FaPercent /> },
      { label: 'Join Campaigns', icon: <FaBullhorn /> },
    ],
  },
  {
    label: 'Account Settings',
    icon: <FaCog />,
    subMenu: [
      { label: 'Business Profile', icon: <FaUserCog /> },
      { label: 'Banking Info', icon: <FaUniversity /> },
      { label: 'Notification Preferences', icon: <FaBellSlash /> },
      { label: 'Add Team Members', icon: <FaUsersCog /> },
    ],
  },
  {
    label: 'Support & Help Center',
    icon: <FaLifeRing />,
    subMenu: [
      { label: 'FAQ', icon: <FaQuestionCircle /> },
      { label: 'Contact Support', icon: <FaHeadset /> },
      { label: 'Download Docs', icon: <FaDownload /> },
      { label: 'VIP WhatsApp/Slack', icon: <FaWhatsapp /> },
    ],
  },
  {
    label: 'Advanced Features',
    icon: <FaRocket />,
    subMenu: [
      { label: 'AI Activity Optimizer', icon: <FaRobot /> },
      { label: 'Emotion Tracking Tags', icon: <FaSmile /> },
      { label: 'Environmental Impact Tracker', icon: <FaLeaf /> },
      { label: 'Partner Leaderboard', icon: <FaTrophy /> },
    ],
  },
];

function AdventurePublishingSection() {
  const [form, setForm] = useState({ title: '', description: '', location: '', type: '', price: '' });
  const [published, setPublished] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePublish = (e) => {
    e.preventDefault();
    // Save to localStorage (simulate backend)
    const adventures = JSON.parse(localStorage.getItem('publishedAdventures') || '[]');
    adventures.push({ ...form, id: Date.now() });
    localStorage.setItem('publishedAdventures', JSON.stringify(adventures));
    setPublished(true);
    setForm({ title: '', description: '', location: '', type: '', price: '' });
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-10 mt-6 backdrop-blur-sm bg-white/30">
      <h2 className="text-3xl font-extrabold mb-6 text-rose-600 flex items-center gap-2">
        <FaPlus className="text-rose-500 animate-bounce" />
        Publish New Adventure
      </h2>
      {published && <div className="mb-4 text-green-500 font-semibold">Adventure published! It will appear on the Booking page.</div>}
      <form onSubmit={handlePublish} className="space-y-6">
        <div>
          <label className="block font-semibold mb-2">Title</label>
          <input name="title" value={form.title} onChange={handleChange} className="w-full border-2 border-rose-200 rounded-lg p-3 focus:outline-none focus:border-rose-500 transition duration-200" required />
        </div>
        <div>
          <label className="block font-semibold mb-2">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} className="w-full border-2 border-rose-200 rounded-lg p-3 focus:outline-none focus:border-rose-500 transition duration-200" required />
        </div>
        <div>
          <label className="block font-semibold mb-2">Location</label>
          <input name="location" value={form.location} onChange={handleChange} className="w-full border-2 border-rose-200 rounded-lg p-3 focus:outline-none focus:border-rose-500 transition duration-200" required />
        </div>
        <div>
          <label className="block font-semibold mb-2">Type</label>
          <input name="type" value={form.type} onChange={handleChange} className="w-full border-2 border-rose-200 rounded-lg p-3 focus:outline-none focus:border-rose-500 transition duration-200" required />
        </div>
        <div>
          <label className="block font-semibold mb-2">Price</label>
          <input name="price" value={form.price} onChange={handleChange} className="w-full border-2 border-rose-200 rounded-lg p-3 focus:outline-none focus:border-rose-500 transition duration-200" required />
        </div>
        <button type="submit" className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition-all duration-300">
          Publish Adventure
        </button>
      </form>
    </div>
  );
}

// Helper to check if value is a File or Blob
function isFileOrBlob(obj) {
  return obj && (obj instanceof File || obj instanceof Blob);
}

export default function PartnerDashboard() {
  const { user } = useUser();
  const [selected, setSelected] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const { onboardingData } = useOnboarding();
  const navigate = useNavigate();
  const [partnerStatus, setPartnerStatus] = useState('draft');

  // Get partner status from localStorage
  useEffect(() => {
    const pending = JSON.parse(localStorage.getItem('pendingAdventures') || '[]');
    const approved = JSON.parse(localStorage.getItem('approvedAdventures') || '[]');
    const userEmail = user?.primaryEmailAddress?.emailAddress;
    
    if (approved.some(adv => adv.partnerEmail === userEmail)) {
      setPartnerStatus('approved');
    } else if (pending.some(adv => adv.partnerEmail === userEmail)) {
      setPartnerStatus('pending');
    } else {
      setPartnerStatus('draft');
    }
  }, [user]);

  // Handle publish to SuperAdmin
  const handlePublishToSuperAdmin = async (partnerData) => {
    const userEmail = user?.primaryEmailAddress?.emailAddress;
    const userName = user?.fullName || 'Partner';
    
    const publishData = {
      ...partnerData,
      id: Date.now(),
      partnerEmail: userEmail,
      partnerName: userName,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      // Convert File objects to base64 for storage
      step5: partnerData.step5 ? {
        ...partnerData.step5,
        mainImage: partnerData.step5.mainImage && isFileOrBlob(partnerData.step5.mainImage) 
          ? await fileToBase64(partnerData.step5.mainImage)
          : partnerData.step5.mainImage,
        supportingImages: partnerData.step5.supportingImages 
          ? await Promise.all(partnerData.step5.supportingImages.map(async (img) => 
              isFileOrBlob(img) ? await fileToBase64(img) : img
            ))
          : []
      } : partnerData.step5
    };

    // Add to pending adventures for SuperAdmin review
    const pending = JSON.parse(localStorage.getItem('pendingAdventures') || '[]');
    pending.push(publishData);
    localStorage.setItem('pendingAdventures', JSON.stringify(pending));
    
    setPartnerStatus('pending');
    
    // Show success message
    alert('Adventure submitted for SuperAdmin review! You will be notified once approved.');
  };

  // Helper function to convert File to base64
  const fileToBase64 = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  };
  const stepNames = [
    'Step 1: Basic Info',
    'Step 2: Details',
    'Step 3: Experience',
    'Step 4: Gallery',
    'Step 5: Pricing',
    'Step 6: Schedule',
    'Step 7: Safety',
    'Step 8: Policies',
    'Step 9: Requirements',
    'Step 10: Preview',
    'Step 11: Review',
    'Step 12: Final Horizon',
  ];

  // Helper: Get published adventures from localStorage
  let publishedAdventures = [];
  if (typeof window !== 'undefined') {
    try {
      publishedAdventures = JSON.parse(localStorage.getItem('publishedAdventures')) || [];
    } catch (e) {
      publishedAdventures = [];
    }
  }

  if (user?.primaryEmailAddress?.emailAddress === 'Adarshbalmukundshukla@gmail.co') {
    return <AdminDashboard />;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-rose-50 via-blue-50 to-purple-50">
      {/* Sidebar */}
      <aside className={`transition-all duration-500 bg-white/90 backdrop-blur-sm shadow-2xl p-6 flex flex-col gap-4 border-r border-gray-200/50 min-h-screen ${collapsed ? 'w-20' : 'w-80'}`}>
        <button
          className="mb-8 flex items-center justify-center w-8 h-8 rounded-full hover:bg-rose-100 text-rose-500 self-end"
          onClick={() => setCollapsed(c => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
        <nav className="flex-1">
          <ul className="space-y-2">
            {sidebarItems.map((item, idx) => (
              <li key={idx}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium text-lg
                    ${selected === idx ? 'bg-rose-500 text-white shadow-lg' : 'text-gray-700 hover:bg-rose-100 hover:text-rose-600'}
                    ${collapsed ? 'justify-center px-0' : ''}`}
                  onClick={() => setSelected(idx)}
                >
                  <span className="text-xl">{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-purple-100/20 to-pink-100/20 animate-pulse"></div>
        
        {/* Background Watermark */}
        <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0">
          <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-gray-200/30 tracking-widest transform rotate-12">
            Adventure Triangle
          </span>
        </div>
        {/* Profile Icon on top right */}
        <div className="absolute top-6 right-10 z-10">
          <UserButton afterSignOutUrl="/onboarding2" />
        </div>
        <div className="relative z-10 mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-2 bg-gradient-to-r from-rose-600 via-purple-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-4">
            <span className="text-rose-500 drop-shadow-lg">{sidebarItems[selected].icon}</span>
            <span className="drop-shadow-sm">{sidebarItems[selected].label}</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full"></div>
        </div>
        {/* Section Content */}
        {selected === 0 && (
          <div>
            <p className="text-gray-600 mb-6 text-lg">Review your adventure details and publish for SuperAdmin approval.</p>

            {/* Partner Card */}
            <div className="mb-8 max-w-2xl mx-auto">
              <PartnerCard 
                partnerData={onboardingData}
                onPublish={handlePublishToSuperAdmin}
                status={partnerStatus}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {stepNames.map((step, idx) => {
                const stepData = onboardingData[`step${idx + 1}`] || {};
                const hasDetails = stepData.title || stepData.description || stepData.location || stepData.type || stepData.price;
                return (
                  <div
                    key={idx}
                    className="relative bg-white rounded-2xl shadow-xl flex flex-col gap-2 border-l-8 border-rose-200 hover:border-rose-400 transition group overflow-hidden"
                    style={{ minHeight: 180 }}
                  >
                    {/* Step Icon and Title */}
                    <div className="flex items-center gap-3 mb-2 pt-2 pl-4">
                      <span className="text-2xl text-rose-400 group-hover:text-rose-600 transition">{sidebarItems[0].icon}</span>
                      <span className="font-semibold text-rose-500 text-lg">{step}</span>
                    </div>
                    {/* Edit Button */}
                    <button
                      className="absolute top-4 right-4 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold shadow hover:bg-blue-100 transition"
                      onClick={() => navigate(`/step-${idx + 1}`)}
                    >
                      Edit
                    </button>
                    {/* Card Content */}
                    <div className="flex-1 flex flex-col justify-center px-6 pb-4">
                      {hasDetails ? (
                        <div className="flex flex-col gap-1">
                          {stepData.title && <div className="font-bold text-xl text-rose-600 mb-1">{stepData.title}</div>}
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            {stepData.location && <span className="inline-block bg-rose-50 text-rose-500 px-2 py-1 rounded text-xs font-medium">{stepData.location}</span>}
                            {stepData.type && <span className="inline-block bg-blue-50 text-blue-500 px-2 py-1 rounded text-xs font-medium">{stepData.type}</span>}
                            {stepData.price && <span className="inline-block bg-green-50 text-green-600 px-2 py-1 rounded text-xs font-medium">Price: {stepData.price}</span>}
                          </div>
                          {stepData.description && <div className="text-gray-600 text-sm mt-1 line-clamp-3">{stepData.description}</div>}
                        </div>
                      ) : (
                        <div className="text-gray-400 italic">No data yet for this step.</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Published Adventures Overview */}
            <div className="bg-white rounded-xl shadow p-6 border border-rose-100 mb-8">
              <h3 className="text-xl font-bold text-rose-600 mb-4">Your Published Adventures</h3>
              {publishedAdventures.length === 0 ? (
                <div className="text-gray-500">No adventures published yet.</div>
              ) : (
                <ul className="space-y-4">
                  {publishedAdventures.map((adv, idx) => (
                    <li key={adv.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 bg-gray-50 rounded p-4 border border-gray-100">
                      <div>
                        <div className="font-semibold text-lg text-rose-500">{adv.title}</div>
                        <div className="text-gray-700 text-sm">{adv.location} &mdash; {adv.type}</div>
                        <div className="text-gray-500 text-xs mt-1">{adv.description}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          className="bg-rose-500 text-white px-4 py-2 rounded font-bold hover:bg-rose-600 transition"
                          onClick={() => {
                            navigate('/booking');
                          }}
                        >
                          See Your Adventure
                        </button>
                        <button
                          className="bg-yellow-500 text-white px-6 py-3 text-lg rounded font-bold hover:bg-yellow-600 transition shadow-lg border-2 border-yellow-400"
                          style={{ minWidth: 120 }}
                          onClick={() => {
                            // Move to pendingAdventures and remove from publishedAdventures
                            let published = JSON.parse(localStorage.getItem('publishedAdventures') || '[]');
                            let pending = JSON.parse(localStorage.getItem('pendingAdventures') || '[]');
                            const advIdx = published.findIndex(a => a.id === adv.id);
                            if (advIdx !== -1) {
                              const toPending = { ...published[advIdx], status: 'pending' };
                              pending.push(toPending);
                              published.splice(advIdx, 1);
                              localStorage.setItem('pendingAdventures', JSON.stringify(pending));
                              localStorage.setItem('publishedAdventures', JSON.stringify(published));
                              window.location.reload();
                            }
                          }}
                        >
                          Publish
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
        {selected === 1 && (
          <div className="p-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold text-rose-600 mb-6 flex items-center gap-2"><FaTasks /> Activity Management</h2>
            <button
              className="mb-6 bg-rose-500 text-white px-4 py-2 rounded font-bold hover:bg-rose-600 transition"
              onClick={() => navigate('/step-1')}
            >
              + Add New Activity
            </button>
            {publishedAdventures.length === 0 ? (
              <div className="text-gray-500">No activities found. Click above to add your first adventure!</div>
            ) : (
              <div className="space-y-8">
                {publishedAdventures.map((adv, idx) => (
                  <div key={adv.id} className="border rounded-xl shadow p-6 bg-gray-50 relative">
                    <button
                      className="absolute top-4 right-4 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold shadow hover:bg-red-200 transition"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this activity?')) {
                          const updated = publishedAdventures.filter(a => a.id !== adv.id);
                          localStorage.setItem('publishedAdventures', JSON.stringify(updated));
                          window.location.reload();
                        }
                      }}
                    >
                      Delete
                    </button>
                    {/* Step 2: Basic Info */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-lg text-rose-600">Basic Info</span>
                        <button className="text-blue-600 text-xs font-semibold hover:underline" onClick={() => navigate('/step-2')}>Edit</button>
                      </div>
                      <div className="text-gray-800">{adv.title}</div>
                      <div className="text-gray-500 text-sm">{adv.description}</div>
                    </div>
                    {/* Step 3: Category/Type */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-lg text-rose-600">Category/Type</span>
                        <button className="text-blue-600 text-xs font-semibold hover:underline" onClick={() => navigate('/step-3')}>Edit</button>
                      </div>
                      <div className="text-gray-800">{adv.type}</div>
                    </div>
                    {/* Step 4: Unique/Role/Duration/Pricing */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-lg text-rose-600">Details</span>
                        <button className="text-blue-600 text-xs font-semibold hover:underline" onClick={() => navigate('/step-4')}>Edit</button>
                      </div>
                      {/* You can expand this with more fields as you add them to publishedAdventures */}
                      <div className="text-gray-800">Pricing: {adv.price}</div>
                    </div>
                    {/* Step 5: Photos/Videos (not stored in publishedAdventures yet) */}
                    {/* Step 6: Tags/Story (not stored in publishedAdventures yet) */}
                    {/* Step 8: Booking/Calendar (not stored in publishedAdventures yet) */}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {selected === 2 && <div className="p-6 bg-white rounded-xl shadow">Host Data Management (Coming soon)</div>}
        {selected === 3 && <div className="p-6 bg-white rounded-xl shadow">Payment & Payouts (Coming soon)</div>}
        {selected === 4 && (
          <div className="p-6 bg-white rounded-xl shadow space-y-8">
            <h2 className="text-2xl font-bold text-rose-600 mb-6 flex items-center gap-2"><FaMoneyCheckAlt /> Payouts & Earnings</h2>
            <PayoutSetup />
            <EarningsDashboard />
          </div>
        )}
        {selected === 5 && <AdventurePublishingSection />}
        {selected === 6 && <div className="p-6 bg-white rounded-xl shadow">Booking Management (Coming soon)</div>}
        {selected === 7 && <div className="p-6 bg-white rounded-xl shadow">Analytics & Insights (Coming soon)</div>}
        {selected === 8 && <div className="p-6 bg-white rounded-xl shadow">Support & Help Center (Coming soon)</div>}
      </main>
    </div>
  );
}
