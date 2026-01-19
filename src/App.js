import React, { useState } from 'react';
import { MessageCircle, ArrowLeft, User, MapPin, Heart, Sparkles, Users, X, Check } from 'lucide-react';

const NeuroParentConnect = () => {
  const [currentView, setCurrentView] = useState('onboarding');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [userProfile, setUserProfile] = useState({
    parentName: '',
    childAge: '',
    location: '',
    diagnosis: [],
    difficulties: [],
    supportNeeds: [],
    behavioral: [],
    whatsapp: ''
  });
  const [matches, setMatches] = useState([]);
  const [filters, setFilters] = useState({
    diagnosis: [],
    location: ''
  });

  const profiles = [
    {
      id: 1,
      parentName: 'Sarah M.',
      childAge: '7',
      location: 'Brooklyn, NY',
      diagnosis: ['ADHD', 'Anxiety'],
      difficulties: ['Focus', 'Transitions', 'Sleep'],
      supportNeeds: ['Social skills', 'Executive function'],
      behavioral: ['Sensory seeking', 'Emotional regulation'],
      whatsapp: '+1234567890',
      bio: 'Looking for parents who get it. Love connecting over coffee and playdates.',
      avatar: '🎨'
    },
    {
      id: 2,
      parentName: 'Mike T.',
      childAge: '9',
      location: 'Brooklyn, NY',
      diagnosis: ['Autism', 'ADHD'],
      difficulties: ['Social interaction', 'Loud noises', 'New routines'],
      supportNeeds: ['Communication', 'Social skills'],
      behavioral: ['Routine-oriented', 'Sensory sensitive'],
      whatsapp: '+1234567891',
      bio: 'Dad of an amazing kiddo. Always learning, always growing.',
      avatar: '🚂'
    },
    {
      id: 3,
      parentName: 'Priya K.',
      childAge: '6',
      location: 'Queens, NY',
      diagnosis: ['Autism'],
      difficulties: ['Verbal expression', 'Eye contact', 'Group activities'],
      supportNeeds: ['Speech therapy', 'OT support'],
      behavioral: ['Visual learner', 'Hyperlexic'],
      whatsapp: '+1234567892',
      bio: 'Parent advocate and special ed teacher. Let\'s support each other!',
      avatar: '📚'
    },
    {
      id: 4,
      parentName: 'Jordan L.',
      childAge: '8',
      location: 'Manhattan, NY',
      diagnosis: ['ADHD', 'Dyslexia'],
      difficulties: ['Reading', 'Sitting still', 'Organization'],
      supportNeeds: ['Academic support', 'Executive function'],
      behavioral: ['Hyperactive', 'Creative thinker'],
      whatsapp: '+1234567893',
      bio: 'Single parent navigating it all. Would love to meet other parents nearby.',
      avatar: '⚽'
    },
    {
      id: 5,
      parentName: 'Emma R.',
      childAge: '5',
      location: 'Bronx, NY',
      diagnosis: ['Autism', 'Sensory Processing'],
      difficulties: ['Textures', 'Crowds', 'Change'],
      supportNeeds: ['OT support', 'Social skills'],
      behavioral: ['Sensory sensitive', 'Non-verbal'],
      whatsapp: '+1234567894',
      bio: 'New to the area. Looking for understanding friends and playdate buddies.',
      avatar: '🎵'
    }
  ];

  const diagnosisOptions = ['ADHD', 'Autism', 'Anxiety', 'Dyslexia', 'OCD', 'Sensory Processing', 'Other'];
  const difficultiesOptions = ['Focus', 'Sleep', 'Transitions', 'Social interaction', 'Loud noises', 'Reading', 'Writing', 'Eye contact', 'Crowds', 'Textures', 'Change', 'Organization'];
  const supportOptions = ['Social skills', 'Communication', 'Executive function', 'Emotional regulation', 'Academic support', 'Life skills'];
  const behavioralOptions = ['Sensory seeking', 'Sensory sensitive', 'Routine-oriented', 'Visual learner', 'Hyperactive', 'Anxious'];

  const toggleArrayItem = (array, item) => {
    return array.includes(item) 
      ? array.filter(i => i !== item)
      : [...array, item];
  };

  const filteredProfiles = profiles.filter(profile => {
    if (filters.diagnosis.length > 0) {
      const hasMatch = filters.diagnosis.some(d => profile.diagnosis.includes(d));
      if (!hasMatch) return false;
    }
    if (filters.location && !profile.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    return true;
  });

  const isMatched = (profileId) => {
    return matches.some(m => m.id === profileId);
  };

  const handleMatch = (profile) => {
    if (!matches.find(m => m.id === profile.id)) {
      setMatches([...matches, profile]);
    }
  };

  const handleUnmatch = (profileId) => {
    setMatches(matches.filter(m => m.id !== profileId));
  };

  const openWhatsApp = (phone, name) => {
    const message = encodeURIComponent(`Hi ${name}! We matched on NeuroParent Connect. I'd love to connect!`);
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  // Onboarding View
  if (currentView === 'onboarding') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="text-purple-500" size={32} />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                NeuroParent Connect
              </h1>
              <Heart className="text-pink-500" size={32} />
            </div>
            <p className="text-gray-600 text-lg">Find your support community ✨</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl space-y-8">
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">👋 Your Name</label>
              <input
                type="text"
                value={userProfile.parentName}
                onChange={(e) => setUserProfile({...userProfile, parentName: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="Sarah"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">👶 Child's Age</label>
              <input
                type="text"
                value={userProfile.childAge}
                onChange={(e) => setUserProfile({...userProfile, childAge: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="7"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">📍 Location</label>
              <input
                type="text"
                value={userProfile.location}
                onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="Brooklyn, NY"
              />
            </div>

            <div className="pt-4">
              <label className="block text-sm font-semibold mb-4 text-gray-700">🧠 Diagnosis</label>
              <div className="flex flex-wrap gap-2">
                {diagnosisOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setUserProfile({
                      ...userProfile,
                      diagnosis: toggleArrayItem(userProfile.diagnosis, option)
                    })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      userProfile.diagnosis.includes(option)
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-sm font-semibold mb-4 text-gray-700">⚠️ Difficulties</label>
              <div className="flex flex-wrap gap-2">
                {difficultiesOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setUserProfile({
                      ...userProfile,
                      difficulties: toggleArrayItem(userProfile.difficulties, option)
                    })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      userProfile.difficulties.includes(option)
                        ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-sm font-semibold mb-4 text-gray-700">🤝 Support Needs</label>
              <div className="flex flex-wrap gap-2">
                {supportOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setUserProfile({
                      ...userProfile,
                      supportNeeds: toggleArrayItem(userProfile.supportNeeds, option)
                    })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      userProfile.supportNeeds.includes(option)
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-sm font-semibold mb-4 text-gray-700">⭐ Behavioral Traits</label>
              <div className="flex flex-wrap gap-2">
                {behavioralOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setUserProfile({
                      ...userProfile,
                      behavioral: toggleArrayItem(userProfile.behavioral, option)
                    })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      userProfile.behavioral.includes(option)
                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-sm font-semibold mb-3 text-gray-700">💬 WhatsApp Number</label>
              <input
                type="tel"
                value={userProfile.whatsapp}
                onChange={(e) => setUserProfile({...userProfile, whatsapp: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="+1234567890"
              />
              <p className="text-xs text-gray-500 mt-2">🔒 Only visible to parents you match with</p>
            </div>

            <button
              onClick={() => setCurrentView('browse')}
              disabled={!userProfile.parentName || !userProfile.whatsapp}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2 mt-8"
            >
              <Users size={24} />
              Start Browsing
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Profile Detail View
  if (currentView === 'profile-detail' && selectedProfile) {
    const matched = isMatched(selectedProfile.id);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setCurrentView('browse')}
            className="flex items-center gap-2 text-gray-600 mb-6 hover:text-purple-600 transition font-medium"
          >
            <ArrowLeft size={20} />
            Back to Browse
          </button>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-5xl">{selectedProfile.avatar}</div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-1">{selectedProfile.parentName}</h2>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={16} />
                    <span>{selectedProfile.location}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">{selectedProfile.childAge}</div>
                <div className="text-sm text-gray-600">years old</div>
              </div>
            </div>

            {matched && (
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 mb-6 flex items-center gap-3">
                <Check className="text-green-600" size={24} />
                <div className="flex-1">
                  <p className="font-semibold text-green-800">You're matched! 🎉</p>
                  <p className="text-sm text-green-700">WhatsApp: {selectedProfile.whatsapp}</p>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4 mb-6">
              <p className="text-gray-700 italic">"{selectedProfile.bio}"</p>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wide">🧠 Diagnosis</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.diagnosis.map(item => (
                    <span key={item} className="px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 rounded-full text-sm font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wide">⚠️ Difficulties</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.difficulties.map(item => (
                    <span key={item} className="px-4 py-2 bg-gradient-to-r from-red-100 to-pink-200 text-red-800 rounded-full text-sm font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wide">🤝 Support Needs</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.supportNeeds.map(item => (
                    <span key={item} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-200 text-blue-800 rounded-full text-sm font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wide">⭐ Behavioral Traits</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.behavioral.map(item => (
                    <span key={item} className="px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 rounded-full text-sm font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {matched ? (
              <div className="space-y-3 mt-8">
                <button
                  onClick={() => openWhatsApp(selectedProfile.whatsapp, selectedProfile.parentName)}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={24} />
                  Message on WhatsApp
                </button>
                <button
                  onClick={() => handleUnmatch(selectedProfile.id)}
                  className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-all flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Unmatch
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleMatch(selectedProfile)}
                className="w-full mt-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Heart size={24} />
                Request to Match
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Browse View
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
              Browse Parents
            </h1>
            <p className="text-gray-600 text-lg flex items-center gap-2">
              <Users size={20} className="text-purple-500" />
              {filteredProfiles.length} amazing parents nearby
              {matches.length > 0 && (
                <span className="ml-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                  {matches.length} {matches.length === 1 ? 'match' : 'matches'}
                </span>
              )}
            </p>
          </div>
          <button
            onClick={() => setCurrentView('onboarding')}
            className="flex items-center gap-2 text-gray-600 hover:text-purple-600 font-medium transition bg-white px-4 py-2 rounded-xl shadow-md hover:shadow-lg"
          >
            <User size={20} />
            Edit Profile
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <h3 className="font-bold text-lg mb-4 text-gray-800">🔍 Filter Parents</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-3">Diagnosis</label>
              <div className="flex flex-wrap gap-2">
                {diagnosisOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => setFilters({
                      ...filters,
                      diagnosis: toggleArrayItem(filters.diagnosis, option)
                    })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      filters.diagnosis.includes(option)
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Location</label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="Search by location..."
              />
            </div>
          </div>
        </div>

        {/* Profile Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfiles.map(profile => {
            const matched = isMatched(profile.id);
            return (
              <div
                key={profile.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer relative"
                onClick={() => {
                  setSelectedProfile(profile);
                  setCurrentView('profile-detail');
                }}
              >
                {matched && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Check size={14} />
                    Matched
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{profile.avatar}</div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{profile.parentName}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin size={14} />
                        <span>{profile.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center bg-purple-100 rounded-lg px-3 py-1">
                    <div className="text-lg font-bold text-purple-600">{profile.childAge}</div>
                    <div className="text-xs text-gray-600">yrs</div>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4 line-clamp-2 italic">"{profile.bio}"</p>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {profile.diagnosis.slice(0, 2).map(item => (
                      <span key={item} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                        {item}
                      </span>
                    ))}
                    {profile.diagnosis.length > 2 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
                        +{profile.diagnosis.length - 2}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {profile.difficulties.slice(0, 3).map(item => (
                      <span key={item} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        {item}
                      </span>
                    ))}
                    {profile.difficulties.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
                        +{profile.difficulties.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (matched) {
                      openWhatsApp(profile.whatsapp, profile.parentName);
                    } else {
                      handleMatch(profile);
                    }
                  }}
                  className={`w-full mt-4 py-3 rounded-xl font-bold shadow-md transform hover:scale-105 transition-all flex items-center justify-center gap-2 ${
                    matched
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
                  }`}
                >
                  {matched ? (
                    <>
                      <MessageCircle size={18} />
                      Message
                    </>
                  ) : (
                    <>
                      <Heart size={18} />
                      Match
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No profiles match your filters</p>
            <p className="text-gray-400 text-sm">Try adjusting them to find more parents!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NeuroParentConnect;
