import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ShoppingBag, Clock, Gift, Star, Users, Package, Share2, Mail, TrendingUp, Award, Heart, Bell, AlertCircle, Zap } from 'lucide-react';

const SkincareSite = () => {
  const [view, setView] = useState('shop');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [waitTime, setWaitTime] = useState(0);
  const [activity, setActivity] = useState('game');
  const [discount, setDiscount] = useState(0);
  const [orderComplete, setOrderComplete] = useState(false);
  const [queuePosition, setQueuePosition] = useState(Math.floor(Math.random() * 500) + 100);
  const [email, setEmail] = useState('');
  const [emailCaptured, setEmailCaptured] = useState(false);
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [liveViewers, setLiveViewers] = useState(2453);
  const [wishlist, setWishlist] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [recentOrders, setRecentOrders] = useState(0);

  const products = [
    {
      id: 1,
      name: "Radiant Glow Serum",
      price: 2499,
      stock: 47,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
      description: "Vitamin C enriched serum for luminous skin",
      rating: 4.8,
      reviews: 1247
    },
    {
      id: 2,
      name: "Hydra Boost Cream",
      price: 1999,
      stock: 23,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
      description: "24-hour moisture lock formula",
      rating: 4.9,
      reviews: 892
    },
    {
      id: 3,
      name: "Clear Skin Toner",
      price: 1499,
      stock: 61,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
      description: "Balancing toner with natural extracts",
      rating: 4.7,
      reviews: 654
    }
  ];

  useEffect(() => {
    const viewerInterval = setInterval(() => {
      setLiveViewers(prev => Math.max(2000, prev + Math.floor(Math.random() * 40) - 15));
    }, 3000);

    const ordersInterval = setInterval(() => {
      setRecentOrders(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);

    return () => {
      clearInterval(viewerInterval);
      clearInterval(ordersInterval);
    };
  }, []);

  useEffect(() => {
    if (view === 'waiting') {
      if (!emailCaptured) {
        const timer = setTimeout(() => setShowEmailPopup(true), 3000);
        return () => clearTimeout(timer);
      }

      const timer = setInterval(() => {
        setWaitTime(prev => {
          const newTime = prev + 1;
          
          if (newTime >= 300 && discount < 5) setDiscount(5);
          if (newTime >= 600 && discount < 10) setDiscount(10);
          if (newTime >= 900 && discount < 15) setDiscount(15);
          
          if (newTime % 5 === 0 && queuePosition > 1) {
            setQueuePosition(prev => Math.max(1, prev - Math.floor(Math.random() * 15) - 5));
          }
          
          if (newTime >= 60) {
            setOrderComplete(true);
            clearInterval(timer);
          }
          return newTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [view, emailCaptured, discount, queuePosition]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const estimatedWait = Math.ceil(queuePosition * 0.08);

  const handleOrder = (product) => {
    setSelectedProduct(product);
    setView('waiting');
    setWaitTime(0);
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setEmailCaptured(true);
      setShowEmailPopup(false);
      setDiscount(prev => prev + 5);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your patience! Your {selectedProduct.name} is on its way.
          </p>
          
          {discount > 0 && (
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
              <Gift className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-yellow-800 font-semibold">
                You've earned a {discount}% discount for waiting!
              </p>
              <p className="text-sm text-yellow-700 mt-1">
                Saved ₹{Math.round(selectedProduct.price * discount / 100)}
              </p>
              <p className="text-xs text-yellow-600 mt-2">
                Final Price: ₹{selectedProduct.price - Math.round(selectedProduct.price * discount / 100)}
              </p>
            </div>
          )}

          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4 mb-6">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-purple-800 font-semibold mb-2">
              VIP Access Unlocked! 🎉
            </p>
            <p className="text-sm text-purple-700">
              You'll get priority access to our next celebrity drop!
            </p>
          </div>

          <button
            onClick={() => setShowShareModal(true)}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition mb-3 flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            Share Your Purchase
          </button>

          <button
            onClick={() => {
              setView('shop');
              setOrderComplete(false);
              setDiscount(0);
              setQueuePosition(Math.floor(Math.random() * 500) + 100);
            }}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Continue Shopping
          </button>
        </div>

        {showShareModal && (
          <ShareModal 
            product={selectedProduct}
            onClose={() => setShowShareModal(false)}
          />
        )}
      </div>
    );
  }

  if (view === 'waiting') {
    return (
      <WaitingRoom
        product={selectedProduct}
        waitTime={waitTime}
        formatTime={formatTime}
        activity={activity}
        setActivity={setActivity}
        discount={discount}
        queuePosition={queuePosition}
        estimatedWait={estimatedWait}
        products={products}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        showEmailPopup={showEmailPopup}
        setShowEmailPopup={setShowEmailPopup}
        email={email}
        setEmail={setEmail}
        handleEmailSubmit={handleEmailSubmit}
        emailCaptured={emailCaptured}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Viral Banner */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-4 text-center animate-pulse">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Sparkles className="w-5 h-5" />
          <p className="text-sm md:text-base font-semibold">
            🔥 AS SEEN ON @PRIYANKA'S INSTAGRAM STORY! High demand - limited stock available
          </p>
          <Sparkles className="w-5 h-5" />
        </div>
      </div>

      {/* Surge Alert */}
      <div className="bg-red-50 border-b-2 border-red-200 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span className="font-semibold">HIGH TRAFFIC ALERT:</span>
          <span>{recentOrders} orders in the last 10 minutes</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Glow Beauty
              </h1>
              <p className="text-gray-600 mt-1">Radiance in every drop</p>
            </div>
            <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border-2 border-red-200">
              <Users className="w-5 h-5 text-red-600 animate-pulse" />
              <span className="text-red-600 font-bold">{liveViewers.toLocaleString()}</span>
              <span className="text-red-600 text-sm">shopping now</span>
            </div>
          </div>
        </div>
      </header>

      {/* Celebrity Endorsement Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 mb-8 border-2 border-pink-200 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
              <Zap className="w-10 h-10 text-pink-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-800">Featured in @PriyankaChopra's Story</h3>
                <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded-full font-semibold">VIRAL</span>
              </div>
              <p className="text-gray-700 mb-3">"Finally found the secret to glowing skin! My makeup artist recommended this and I'm obsessed 💕 Best skincare ever!"</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-pink-600 font-semibold">
                  <Heart className="w-4 h-4" />
                  <span>2.3M likes</span>
                </div>
                <div className="flex items-center gap-1 text-purple-600 font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  <span>300% surge in orders</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stock Warning */}
        <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-4 mb-8">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
            <div>
              <p className="font-bold text-orange-800">Limited Stock Due to Viral Demand</p>
              <p className="text-sm text-orange-700">Our servers are experiencing high traffic. You may need to wait in queue to complete your order.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  ONLY {product.stock} LEFT
                </div>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
                >
                  <Heart 
                    className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                  />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">₹{product.price}</span>
                  <button
                    onClick={() => handleOrder(product)}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition flex items-center gap-2 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Notification Bell */}
      <button className="fixed bottom-6 right-6 bg-purple-600 text-white p-4 rounded-full shadow-2xl hover:bg-purple-700 transition hover:scale-110 animate-bounce">
        <Bell className="w-6 h-6" />
      </button>
    </div>
  );
};

const WaitingRoom = ({ product, waitTime, formatTime, activity, setActivity, discount, queuePosition, estimatedWait, products, wishlist, toggleWishlist, showEmailPopup, setShowEmailPopup, email, setEmail, handleEmailSubmit, emailCaptured }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Status Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">You're in the queue!</h2>
              <p className="text-gray-600">Ordering: {product.name}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-purple-600">
                <Clock className="w-6 h-6" />
                <span className="text-3xl font-bold">{formatTime(waitTime)}</span>
              </div>
              <p className="text-sm text-gray-500">Wait time</p>
            </div>
          </div>

          {/* Queue Position */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-bold text-blue-800 text-lg">Position #{queuePosition}</p>
                  <p className="text-sm text-blue-700">Estimated wait: ~{estimatedWait} minutes</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-600">People ahead</p>
                <p className="text-2xl font-bold text-blue-700">{queuePosition - 1}</p>
              </div>
            </div>
          </div>

          {/* Discount Progress */}
          {discount > 0 ? (
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 flex items-center gap-3">
              <Gift className="w-8 h-8 text-yellow-600" />
              <div className="flex-1">
                <p className="font-bold text-yellow-800">You've earned a {discount}% discount!</p>
                <p className="text-sm text-yellow-700">Thanks for your patience 💛</p>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-yellow-800 text-sm font-semibold">
                  ⏰ Unlock discounts for waiting!
                </p>
              </div>
              <div className="space-y-1 text-xs text-yellow-700">
                <p>✨ 5 minutes = 5% off</p>
                <p>✨ 10 minutes = 10% off</p>
                <p>✨ 15 minutes = 15% off</p>
              </div>
            </div>
          )}
        </div>

        {/* Activity Selector */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Pass the time with:</h3>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setActivity('game')}
              className={`py-3 rounded-lg font-semibold transition ${
                activity === 'game'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🎮 Play Game
            </button>
            <button
              onClick={() => setActivity('quiz')}
              className={`py-3 rounded-lg font-semibold transition ${
                activity === 'quiz'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📝 Skin Quiz
            </button>
            <button
              onClick={() => setActivity('browse')}
              className={`py-3 rounded-lg font-semibold transition ${
                activity === 'browse'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🛍️ Browse
            </button>
          </div>
        </div>

        {/* Activity Area */}
        {activity === 'game' && <PingPongGame />}
        {activity === 'quiz' && <SkincareQuiz />}
        {activity === 'browse' && (
          <BrowseProducts 
            products={products} 
            currentProduct={product}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        )}
      </div>

      {/* Email Capture Popup */}
      {showEmailPopup && !emailCaptured && (
        <EmailPopup
          email={email}
          setEmail={setEmail}
          handleEmailSubmit={handleEmailSubmit}
          onClose={() => setShowEmailPopup(false)}
        />
      )}
    </div>
  );
};

const EmailPopup = ({ email, setEmail, handleEmailSubmit, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Get an Extra 5% Off!
          </h3>
          <p className="text-gray-600">
            Enter your email and we'll also notify you when it's your turn
          </p>
        </div>

        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg mb-4 focus:border-purple-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition"
          >
            Claim My 5% Discount
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          We respect your privacy. No spam, ever.
        </p>
      </div>
    </div>
  );
};

const ShareModal = ({ product, onClose }) => {
  const shareText = `I just got the amazing ${product.name} from Glow Beauty! 🌟`;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Share Your Purchase</h3>
        <p className="text-gray-600 mb-6">Tell your friends about Glow Beauty!</p>
        
        <div className="space-y-3 mb-6">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Share on Facebook
          </button>
          <button className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition">
            Share on Instagram
          </button>
          <button className="w-full bg-blue-400 text-white py-3 rounded-lg font-semibold hover:bg-blue-500 transition">
            Share on Twitter
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const BrowseProducts = ({ products, currentProduct, wishlist, toggleWishlist }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Browse While You Wait
      </h3>
      <p className="text-gray-600 mb-6 text-sm">
        Add products to your wishlist for next time!
      </p>
      
      <div className="space-y-4">
        {products.filter(p => p.id !== currentProduct.id).map(product => (
          <div key={product.id} className="flex gap-4 border-2 border-gray-100 rounded-lg p-4 hover:border-purple-300 transition">
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">{product.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-purple-600">₹{product.price}</span>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                    wishlist.includes(product.id)
                      ? 'bg-red-100 text-red-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-600' : ''}`} />
                  {wishlist.includes(product.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PingPongGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const gameState = useRef({
    ballX: 300,
    ballY: 200,
    ballSpeedX: 4,
    ballSpeedY: 4,
    paddleY: 150,
    score: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const gameLoop = () => {
      const state = gameState.current;
      
      ctx.fillStyle = '#f3e8ff';
      ctx.fillRect(0, 0, 600, 400);

      ctx.fillStyle = '#9333ea';
      ctx.beginPath();
      ctx.arc(state.ballX, state.ballY, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ec4899';
      ctx.fillRect(20, state.paddleY, 10, 80);

      ctx.strokeStyle = '#d8b4fe';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(300, 0);
      ctx.lineTo(300, 400);
      ctx.stroke();

      if (gameStarted) {
        state.ballX += state.ballSpeedX;
        state.ballY += state.ballSpeedY;

        if (state.ballY <= 0 || state.ballY >= 400) {
          state.ballSpeedY = -state.ballSpeedY;
        }

        if (state.ballX >= 600) {
          state.ballSpeedX = -state.ballSpeedX;
        }

        if (state.ballX <= 30 && state.ballY >= state.paddleY && state.ballY <= state.paddleY + 80) {
          state.ballSpeedX = Math.abs(state.ballSpeedX) * 1.05;
          state.score++;
          setScore(state.score);
          if (state.score > highScore) setHighScore(state.score);
        }

        if (state.ballX < 0) {
          state.ballX = 300;
          state.ballY = 200;
          state.ballSpeedX = 4;
          state.ballSpeedY = 4;
          state.score = 0;
          setScore(0);
        }
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => cancelAnimationFrame(animationId);
  }, [gameStarted, highScore]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    gameState.current.paddleY = Math.max(0, Math.min(320, mouseY - 40));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">🏓 Ping Pong</h3>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Score</p>
            <p className="text-2xl font-bold text-purple-600">{score}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Best</p>
            <p className="text-2xl font-bold text-pink-600">{highScore}</p>
          </div>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        onMouseMove={handleMouseMove}
        className="border-4 border-purple-200 rounded-lg w-full cursor-pointer"
      />
      {!gameStarted && (
        <button
          onClick={() => setGameStarted(true)}
          className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition"
        >
          Start Game
        </button>
      )}
      <p className="text-sm text-gray-600 text-center mt-2">
        Move your mouse to control the paddle
      </p>
    </div>
  );
};

const SkincareQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What's your primary skin concern?",
      options: ["Acne & Blemishes", "Dryness", "Aging & Fine Lines", "Dullness"]
    },
    {
      question: "What's your skin type?",
      options: ["Oily", "Dry", "Combination", "Sensitive"]
    },
    {
      question: "How often do you cleanse your face?",
      options: ["Once daily", "Twice daily", "More than twice", "Occasionally"]
    }
  ];

  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Your Skincare Profile</h3>
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6 mb-4">
          <p className="text-lg font-semibold text-gray-800 mb-3">Recommended Routine:</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌅</span>
              <span className="text-gray-700">Morning: Cleanse → Serum → Moisturize → SPF</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌙</span>
              <span className="text-gray-700">Night: Cleanse → Toner → Serum → Cream</span>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-4">
          <p className="text-yellow-800 font-semibold mb-2">Perfect Match for You:</p>
          <p className="text-yellow-700 text-sm">Based on your answers, the Radiant Glow Serum would be ideal for your skin!</p>
        </div>
        <button
          onClick={resetQuiz}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-gray-800">Skincare Quiz</h3>
          <span className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-6">
        <p className="text-lg font-semibold text-gray-800 mb-4">
          {questions[currentQuestion].question}
        </p>
        <div className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="w-full text-left px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkincareSite;