import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { FaHeart, FaRegHeart, FaRegComment, FaShareSquare, FaTrophy, FaUsers, FaHandsHelping, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const CommunityPage = () => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [postText, setPostText] = useState('');
  const [postImage, setPostImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stories');

  // Hardcoded top performers data
  const topDonors = [
    { id: 1, name: "Green Valley Restaurant", donations: 45, foodSaved: "2.3 tons", peopleFed: 1200, rating: 4.9 },
    { id: 2, name: "Fresh Market Chain", donations: 38, foodSaved: "1.8 tons", peopleFed: 950, rating: 4.8 },
    { id: 3, name: "Community Bakery", donations: 32, foodSaved: "1.5 tons", peopleFed: 800, rating: 4.7 },
    { id: 4, name: "Local Supermarket", donations: 28, foodSaved: "1.2 tons", peopleFed: 650, rating: 4.6 },
    { id: 5, name: "Family Kitchen", donations: 25, foodSaved: "1.0 tons", peopleFed: 550, rating: 4.5 }
  ];

  const topNGOs = [
    { id: 1, name: "Food Rescue Foundation", donationsReceived: 156, peopleServed: 8500, rating: 4.9, specialties: ["Fresh Food", "Emergency Relief"] },
    { id: 2, name: "Community Kitchen Network", donationsReceived: 142, peopleServed: 7200, rating: 4.8, specialties: ["Daily Meals", "Nutrition"] },
    { id: 3, name: "Hope Food Bank", donationsReceived: 128, peopleServed: 6800, rating: 4.7, specialties: ["Food Distribution", "Family Support"] },
    { id: 4, name: "Street Food Angels", donationsReceived: 115, peopleServed: 5900, rating: 4.6, specialties: ["Homeless Support", "Mobile Kitchen"] },
    { id: 5, name: "Neighborhood Care", donationsReceived: 98, peopleServed: 4800, rating: 4.5, specialties: ["Elderly Care", "Children"] }
  ];

  const topVolunteers = [
    { id: 1, name: "Sarah Johnson", deliveries: 89, rating: 4.9, vehicle: "Van", distance: "25km", joined: "Jan 2023" },
    { id: 2, name: "Michael Chen", deliveries: 76, rating: 4.8, vehicle: "Car", distance: "20km", joined: "Feb 2023" },
    { id: 3, name: "Emily Rodriguez", deliveries: 68, rating: 4.7, vehicle: "Bike", distance: "15km", joined: "Mar 2023" },
    { id: 4, name: "David Kumar", deliveries: 62, rating: 4.6, vehicle: "Truck", distance: "30km", joined: "Apr 2023" },
    { id: 5, name: "Lisa Thompson", deliveries: 55, rating: 4.5, vehicle: "Car", distance: "18km", joined: "May 2023" }
  ];

  // Hardcoded food campaigns data
  const foodCampaigns = [
    {
      id: 1,
      title: "Zero Hunger Challenge",
      description: "Join our month-long campaign to eliminate food waste in our community. Every donation counts!",
      status: "ongoing",
      startDate: "2024-01-15",
      endDate: "2024-02-15",
      location: "City Center",
      organizer: "Food Rescue Foundation",
      participants: 245,
      target: 500,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Holiday Food Drive",
      description: "Special campaign during holiday season to ensure no family goes hungry. Extra rewards for participants!",
      status: "upcoming",
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      location: "Multiple Locations",
      organizer: "Community Kitchen Network",
      participants: 0,
      target: 300,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Summer Nutrition Program",
      description: "Focus on providing fresh fruits and vegetables to children during summer break.",
      status: "upcoming",
      startDate: "2024-06-01",
      endDate: "2024-08-31",
      location: "Schools & Community Centers",
      organizer: "Hope Food Bank",
      participants: 0,
      target: 200,
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Emergency Relief Fund",
      description: "Rapid response campaign for natural disasters and emergency situations.",
      status: "ongoing",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      location: "City-wide",
      organizer: "Street Food Angels",
      participants: 89,
      target: 150,
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=200&fit=crop"
    }
  ];

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await api.get('/posts');
        setPosts(response.data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!postText.trim() && !postImage) return;

    setIsSubmitting(true);
    let imageUrl = '';

    if (postImage) {
      const formData = new FormData();
      formData.append('image', postImage);
      try {
        const response = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        imageUrl = response.data.imagePath;
      } catch (error) {
        console.error("Image upload failed:", error);
        alert("Image upload failed. Please try a different image.");
        setIsSubmitting(false);
        return;
      }
    }

    try {
      const postData = { text: postText, image: imageUrl };
      const response = await api.post('/posts', postData);
      setPosts([response.data, ...posts]);
      setPostText('');
      setPostImage(null);
      document.getElementById('image-upload-input').value = null;
    } catch (error) {
      console.error("Failed to create post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await api.put(`/posts/${postId}/like`);
      setPosts(posts.map(post =>
        post._id === postId ? { ...post, likes: response.data } : post
      ));
    } catch (error) {
      console.error("Failed to like post:", error);
    }
  };

  if (loading || authLoading) {
    return <div className="text-center mt-8">Loading community feed...</div>;
  }

  // Check if user is logged in
  if (!user) {
    return (
      <div className="text-center mt-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Authentication Required</h2>
          <p className="text-red-600">Please log in to access the community feed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Community Hub</h1>
        <p className="text-gray-600">Share stories, celebrate heroes, and join campaigns</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-lg shadow-md p-1">
          <button
            onClick={() => setActiveTab('stories')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'stories'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            📖 Stories
          </button>
          <button
            onClick={() => setActiveTab('leaders')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'leaders'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            🏆 Top Performers
          </button>
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'campaigns'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 hover:text-green-600'
            }`}
          >
            🎯 Campaigns
          </button>
        </div>
      </div>

      {/* Stories Tab */}
      {activeTab === 'stories' && (
        <div className="max-w-2xl mx-auto">
          {/* Create Post Form */}
          <div className="bg-white p-4 rounded-lg shadow-md mb-6">
            <form onSubmit={handleCreatePost}>
              <textarea
                className="w-full p-2 border rounded-lg"
                rows="3"
                placeholder={`What's on your mind, ${user.name}?`}
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
              ></textarea>

              <div className="mt-2">
                <label htmlFor="image-upload-input" className="cursor-pointer text-sm text-blue-600 hover:underline">
                  {postImage ? `Selected: ${postImage.name}` : 'Add a photo'}
                </label>
                <input
                  id="image-upload-input"
                  type="file"
                  className="hidden"
                  onChange={(e) => setPostImage(e.target.files[0])}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-green-400"
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </form>
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map(post => {
              const isLikedByUser = user && post.likes.includes(user._id);
              return (
                <div key={post._id} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center mb-2">
                    <div>
                      <p className="font-bold text-gray-800">{post.user?.name || 'Anonymous'}</p>
                      <p className="text-gray-500 text-sm">
                        {new Date(post.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 my-2">{post.text}</p>
                  {post.image && (
                    <img
                      src={`http://localhost:5001${post.image}`}
                      alt="Community post"
                      className="mt-2 rounded-lg w-full"
                    />
                  )}

                  {/* Social Action Bar */}
                  <div className="mt-4 pt-2 border-t flex items-center justify-around">
                    <button
                      onClick={() => handleLike(post._id)}
                      className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-transform transform hover:scale-110"
                    >
                      {isLikedByUser ? (
                        <FaHeart className="text-red-500" size="1.5em" />
                      ) : (
                        <FaRegHeart size="1.5em" />
                      )}
                      <span className="text-sm font-semibold">{post.likes.length}</span>
                    </button>

                    <button
                      className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-transform transform hover:scale-110"
                    >
                      <FaRegComment size="1.5em" />
                      <span className="text-sm font-semibold">Comment</span>
                    </button>

                    <button
                      className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-transform transform hover:scale-110"
                    >
                      <FaShareSquare size="1.5em" />
                      <span className="text-sm font-semibold">Share</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Top Performers Tab */}
      {activeTab === 'leaders' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Donors */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <FaTrophy className="text-yellow-500 text-2xl mr-3" />
              <h3 className="text-xl font-bold text-gray-800">Top Donors</h3>
            </div>
            <div className="space-y-3">
              {topDonors.map((donor, index) => (
                <div key={donor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-600 mr-3">#{index + 1}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{donor.name}</p>
                      <p className="text-sm text-gray-500">{donor.donations} donations</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">{donor.foodSaved}</p>
                    <p className="text-xs text-gray-500">{donor.peopleFed} people fed</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top NGOs */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <FaUsers className="text-blue-500 text-2xl mr-3" />
              <h3 className="text-xl font-bold text-gray-800">Top NGOs</h3>
            </div>
            <div className="space-y-3">
              {topNGOs.map((ngo, index) => (
                <div key={ngo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-600 mr-3">#{index + 1}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{ngo.name}</p>
                      <p className="text-sm text-gray-500">{ngo.donationsReceived} donations received</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-blue-600">{ngo.peopleServed.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">people served</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Volunteers */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <FaHandsHelping className="text-purple-500 text-2xl mr-3" />
              <h3 className="text-xl font-bold text-gray-800">Top Volunteers</h3>
            </div>
            <div className="space-y-3">
              {topVolunteers.map((volunteer, index) => (
                <div key={volunteer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-gray-600 mr-3">#{index + 1}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{volunteer.name}</p>
                      <p className="text-sm text-gray-500">{volunteer.deliveries} deliveries</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-purple-600">⭐ {volunteer.rating}</p>
                    <p className="text-xs text-gray-500">{volunteer.vehicle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {foodCampaigns.map((campaign) => (
            <div key={campaign.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    campaign.status === 'ongoing' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {campaign.status === 'ongoing' ? '🟢 Ongoing' : '🔵 Upcoming'}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{campaign.title}</h3>
                <p className="text-gray-600 mb-4">{campaign.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <FaCalendarAlt className="mr-2" />
                    <span>{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaMapMarkerAlt className="mr-2" />
                    <span>{campaign.location}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    <span className="font-semibold">Organized by:</span> {campaign.organizer}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{campaign.participants}/{campaign.target} participants</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(campaign.participants / campaign.target) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                  {campaign.status === 'ongoing' ? 'Join Campaign' : 'Get Notified'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
