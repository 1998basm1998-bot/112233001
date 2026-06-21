import { useState, useEffect } from "react";
import {
  MapPin,
  Search,
  Star,
  Clock,
  Home,
  FileText,
  ShoppingCart,
  User,
  ChevronRight,
  Plus,
  Minus,
  Map as MapIcon,
  Sun,
  Moon,
  Droplet,
  CheckCircle,
} from "lucide-react";

type Tab = "home" | "search" | "orders" | "cart" | "account";

type RestaurantType = {
  id: number;
  name: string;
  rating: string;
  time: string;
  fee: string;
  image: string;
  banner: string;
};

type CartItemType = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantType | null>(null);
  
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "success">("cart");
  const [theme, setTheme] = useState<"light" | "dark" | "glass">("light");

  const toggleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("glass");
    else setTheme("light");
  };

  // Form states
  const [name, setName] = useState("");
  const [point, setPoint] = useState("");
  const [phone, setPhone] = useState("");
  const [locationStatus, setLocationStatus] = useState<"idle" | "requesting" | "success" | "error">("idle");
  const [detectedCity, setDetectedCity] = useState("");

  const handleGetLocation = () => {
    setLocationStatus("requesting");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}&accept-language=ar`);
            const data = await res.json();
            
            let city = "تم تحديد الإحداثيات بنجاح";
            if (data && data.address) {
                 city = data.address.city || data.address.town || data.address.state || data.address.country || city;
            }
            
            setDetectedCity(city);
            setLocationStatus("success");
          } catch (error) {
            setDetectedCity("تم تحديد الإحداثيات بنجاح");
            setLocationStatus("success");
          }
        },
        (error) => {
          console.error("Error getting location: ", error);
          setLocationStatus("error");
        }
      );
    } else {
      setLocationStatus("error");
    }
  };

  const banners = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=1000&auto=format&fit=crop", // pizza
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop", // grill
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop", // spread
    },
  ];

  const categories = [
    { id: 1, name: "مشاوي", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=200&auto=format&fit=crop", bgColor: "bg-[#f3e8ff] dark:bg-purple-900/30" },
    { id: 2, name: "برجر", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop", bgColor: "bg-[#ffe8cc] dark:bg-orange-900/30" },
    { id: 3, name: "بيتزا", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=200&auto=format&fit=crop", bgColor: "bg-[#ffe1e1] dark:bg-red-900/30" },
    { id: 4, name: "شاورما", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=200&auto=format&fit=crop", bgColor: "bg-[#dcfce7] dark:bg-green-900/30" },
    { id: 5, name: "فطور", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=200&auto=format&fit=crop", bgColor: "bg-[#e0f2fe] dark:bg-blue-900/30" },
  ];

  const suggested: RestaurantType[] = [
    {
      id: 1,
      name: "برجر هاوس",
      rating: "4.6",
      time: "28 min",
      fee: "2000 د.ع",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop",
      banner: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "كباب بغداد",
      rating: "4.8",
      time: "30 min",
      fee: "1500 د.ع",
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=500&auto=format&fit=crop",
      banner: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "دجاج المسحب",
      rating: "4.7",
      time: "25 min",
      fee: "2000 د.ع",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500&auto=format&fit=crop",
      banner: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  const mostOrdered = [
    {
      id: 1,
      name: "كبة حلب",
      price: "2000 د.ع",
      image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "شاورما دجاج",
      price: "3500 د.ع",
      image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "بيتزا ببروني",
      price: "4500 د.ع",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "برجر كلاسيك",
      price: "2500 د.ع",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 5,
      name: "دجاج كرسبي",
      price: "4000 د.ع",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 6,
      name: "بطاطا بالجبن",
      price: "1500 د.ع",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=500&auto=format&fit=crop",
    },
  ];

  const generalItems = [
    { id: 101, name: "ريزو دجاج", price: 4500, image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=500&auto=format&fit=crop" },
    { id: 102, name: "بيتزا ايطالية", price: 5500, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500&auto=format&fit=crop" },
    { id: 103, name: "وجبة كنتاكي", price: 6000, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=500&auto=format&fit=crop" },
    { id: 104, name: "بروستد عائلي", price: 15000, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=500&auto=format&fit=crop" },
  ];

  const [activeBanner, setActiveBanner] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const restaurantItems = [
    { id: 1, name: "برجر كلاسيك", price: 2000, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop" },
    { id: 2, name: "دبل تشيز برجر", price: 3500, image: "https://images.unsplash.com/photo-1586816001966-79b736744398?q=80&w=400&auto=format&fit=crop" },
    { id: 3, name: "وجبة تندر", price: 4000, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=400&auto=format&fit=crop" },
    { id: 4, name: "بطاطا مقلية بالجبن", price: 1500, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=400&auto=format&fit=crop" },
    { id: 5, name: "حلقات البصل", price: 1500, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=400&auto=format&fit=crop" },
    { id: 6, name: "موهيتو فراولة", price: 1000, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=400&auto=format&fit=crop" },
  ];

  const addToCart = (item: any) => {
    setCart((prev) => {
      const exists = prev.find((x) => x.id === item.id);
      if (exists) {
        return prev.map((x) => (x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 1500);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, quantity: x.quantity + delta } : x))
        .filter((x) => x.quantity > 0)
    );
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 2000;
  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const renderCartTab = () => {
    if (checkoutStep === "success") {
      return (
        <div className="px-5 mt-20 text-center flex flex-col items-center">
          <CheckCircle size={64} className="text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">تم الطلب بنجاح!</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">شكراً لك، سيتم توصيل طلبك قريباً.</p>
          <button 
             onClick={() => {
               setCart([]);
               setCheckoutStep("cart");
               setActiveTab("home");
             }}
             className="bg-[#f26322] text-white font-bold py-3 px-8 rounded-xl"
          >
            العودة للرئيسية
          </button>
        </div>
      );
    }

    return (
      <div className="px-5 mt-4 pb-28">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">سلة المشتريات</h2>
        
        {cart.length === 0 ? (
          <div className="text-center flex flex-col items-center mt-20">
            <ShoppingCart size={64} className="text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-gray-500 dark:text-gray-400">السلة فارغة حالياً.</p>
          </div>
        ) : checkoutStep === "cart" ? (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-2xl shadow-sm border bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover ring-1 ring-gray-100 dark:ring-gray-700" />
                <div className="flex-1">
                  <h3 className="font-bold text-[14px] text-gray-900 dark:text-white">{item.name}</h3>
                  <span className="text-[#f26322] font-semibold text-[13px]">{item.price} د.ع</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200 shadow-sm">
                    <Minus size={16} />
                  </button>
                  <span className="font-bold w-5 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 bg-[#f26322] text-white rounded-full flex items-center justify-center shadow-sm">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
            
            <div className="p-4 rounded-2xl mt-6 bg-gray-50 border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
              <div className="flex justify-between mb-2 text-sm text-gray-600 dark:text-gray-300">
                <span>مجموع المنتجات</span>
                <span className="font-bold">{cartSubtotal} د.ع</span>
              </div>
              <div className="flex justify-between mb-4 text-sm text-gray-600 dark:text-gray-300">
                <span>كلفة التوصيل</span>
                <span className="font-bold">{deliveryFee} د.ع</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200 dark:border-gray-600 font-bold text-[17px] text-gray-900 dark:text-white">
                <span>المجموع الكلي</span>
                <span className="text-[#f26322]">{cartSubtotal + deliveryFee} د.ع</span>
              </div>
            </div>

            <button 
              onClick={() => setCheckoutStep("form")}
              className="w-full bg-[#f26322] text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-orange-200 dark:shadow-none transition-transform active:scale-[0.98]"
            >
              تأكيد الطلب
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-4">معلومات التوصيل</h3>
            
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="الاسم" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3.5 rounded-xl border outline-none text-gray-900 bg-gray-50 border-gray-200 focus:border-[#f26322] dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:focus:border-[#f26322]" 
              />
              <input 
                type="text" 
                placeholder="اقرب نقطة دالة" 
                value={point}
                onChange={(e) => setPoint(e.target.value)}
                className="w-full p-3.5 rounded-xl border outline-none text-gray-900 bg-gray-50 border-gray-200 focus:border-[#f26322] dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:focus:border-[#f26322]" 
              />
              <input 
                type="tel" 
                placeholder="الرقم" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3.5 rounded-xl border outline-none text-gray-900 bg-gray-50 border-gray-200 focus:border-[#f26322] dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:focus:border-[#f26322] text-left" dir="ltr" 
              />
              
              <button 
                onClick={handleGetLocation}
                disabled={locationStatus === "requesting"}
                className={`w-full p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors ${
                  locationStatus === "success" 
                    ? "bg-green-50 border-green-200 text-green-600 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400" 
                    : "bg-orange-50 border-orange-200 text-[#f26322] dark:bg-gray-800/50 dark:border-gray-600 dark:text-gray-300"
                }`}
              >
                <div className="flex items-center gap-2">
                  {locationStatus === "requesting" ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-[#f26322] border-t-transparent" />
                  ) : locationStatus === "success" ? (
                    <CheckCircle size={20} className="text-green-500" />
                  ) : (
                    <MapIcon size={20} />
                  )}
                  <span className="font-semibold">
                    {locationStatus === "requesting" 
                      ? "جاري تحديد الموقع..." 
                      : locationStatus === "success"
                        ? "تم تحديد الموقع"
                        : "تحديد الموقع على الخارطة"
                    }
                  </span>
                </div>
                {locationStatus === "success" && detectedCity && (
                  <span className="text-sm opacity-80 mt-1">{detectedCity}</span>
                )}
                {locationStatus === "error" && (
                  <span className="text-xs text-red-500 mt-1">فشل تحديد الموقع. يرجى تفعيل الصلاحية.</span>
                )}
              </button>
            </div>

            <button 
              disabled={!name || !phone || !point}
              onClick={() => {
                setCheckoutStep("success");
              }}
              className="w-full bg-[#f26322] disabled:opacity-50 text-white font-bold py-4 rounded-xl mt-6 shadow-lg shadow-orange-200 dark:shadow-none transition-transform active:scale-[0.98]"
            >
              حفظ الطلب
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`${theme} bg-gray-100 min-h-screen flex items-center justify-center transition-colors duration-300`}>
      <div className="max-w-md mx-auto w-full h-[100dvh] max-h-[100dvh] sm:h-[880px] flex flex-col relative overflow-hidden shadow-2xl ring-1 sm:rounded-[2.5rem] sm:my-8 font-sans transition-colors duration-300 bg-white text-gray-900 ring-gray-100 dark:bg-[#121212] dark:text-white dark:ring-gray-800">
        
        {/* Toast Notification */}
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-full shadow-lg border text-sm font-bold flex items-center gap-2 transition-all duration-300 ${showToast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"} bg-white text-gray-800 border-gray-100 dark:bg-gray-800 dark:text-white dark:border-gray-700`}>
          <CheckCircle size={18} className="text-[#f26322]" />
          تمت إضافة المنتج للسلة
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar pb-6">

        {selectedRestaurant ? (
          <div className="w-full min-h-full relative pb-28 z-20 bg-white dark:bg-[#121212]">
            {/* Header */}
            <div className="sticky top-0 z-30 pt-12 pb-4 px-5 flex items-center shadow-sm bg-white dark:bg-[#1a1a1a]">
              <button 
                onClick={() => setSelectedRestaurant(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 border border-gray-100 shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
              >
                <ChevronRight size={24} />
              </button>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white flex-1 text-center mr-[-40px]">
                {selectedRestaurant.name}
              </h1>
            </div>

            {/* Restaurant Banner */}
            <div className="px-5 mt-4">
              <div className="w-full h-40 rounded-3xl overflow-hidden shadow-md">
                <img src={selectedRestaurant.banner} alt={selectedRestaurant.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex items-center justify-between mt-4 mb-6 px-1">
                <div className="flex items-center gap-1.5 text-sm font-bold text-gray-800 dark:text-gray-200">
                  <Star size={16} className="fill-[#fbbf24] text-[#fbbf24]" /> {selectedRestaurant.rating}
                </div>
                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm font-medium">
                  <Clock size={16} /> {selectedRestaurant.time}
                </div>
                <div className="text-[#f26322] text-sm font-bold bg-[#fff0ea] dark:bg-orange-900/30 px-3 py-1 rounded-full">
                  توصيل: {selectedRestaurant.fee}
                </div>
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="px-5 grid grid-cols-2 gap-4">
              {restaurantItems.map((item) => (
                <div key={item.id} className="animated-border-wrapper rounded-2xl flex flex-col h-full bg-gray-100 dark:bg-gray-800">
                  <div className="animated-border-content flex flex-col h-full bg-white dark:bg-gray-900">
                    <div className="w-full aspect-square p-2">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    </div>
                    <div className="px-3 pb-3 flex-1 flex flex-col justify-end gap-2">
                      <h3 className="font-bold text-[14px] leading-tight text-gray-900 dark:text-white line-clamp-1">{item.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-[#f26322] font-semibold text-[13px]">{item.price} د.ع</span>
                        <button 
                          onClick={() => addToCart(item)}
                          className="w-7 h-7 bg-[#f26322] rounded-full flex items-center justify-center shadow-md shrink-0 active:scale-90 transition-transform"
                        >
                          <Plus size={16} className="text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* HEADER SECTION (Orange area) */}
            <div className="bg-[#f26322] rounded-b-[2rem] pt-12 pb-6 px-5 relative z-10 transition-colors duration-300">
              <div className="flex items-center justify-between text-white mb-6">
                <div className="flex items-center gap-1.5 opacity-90 text-sm">
                  <MapPin size={18} />
                  <span>بغداد، المنصور</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button 
                    onClick={toggleTheme}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                  >
                    {theme === "light" && <Sun size={20} />}
                    {theme === "dark" && <Moon size={20} />}
                    {theme === "glass" && <Droplet size={20} />}
                  </button>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold tracking-normal">طلباتي</h1>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full text-white mt-1">v1.1</span>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="bg-white dark:bg-gray-800 rounded-xl flex items-center px-4 py-3 gap-3 shadow-lg">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن مطعم أو أكلة..."
                  className="bg-transparent border-none outline-none w-full text-sm text-gray-800 dark:text-white placeholder-gray-400"
                />
              </div>
            </div>

            {activeTab === "home" && (
            <div className="px-5 mt-5 space-y-6 pb-28">
              {/* CATEGORIES ROW */}
              <div className="flex items-center justify-between">
                {categories.map((cat) => (
                  <div key={cat.id} className="flex flex-col items-center gap-2 cursor-pointer">
                    <div
                      className={`w-[60px] h-[60px] rounded-2xl flex items-center justify-center text-3xl shadow-sm ${cat.bgColor} transition-colors`}
                    >
                      <img src={cat.image} alt={cat.name} className="w-10 h-10 object-cover rounded-full shadow-sm ring-2 ring-white/50" />
                    </div>
                    <span className="text-[12px] font-bold text-gray-800 dark:text-gray-200">{cat.name}</span>
                  </div>
                ))}
              </div>

              {/* IMAGE SLIDER BANNER */}
              <div className="relative w-full h-[160px] rounded-2xl overflow-hidden shadow-md">
                {banners.map((banner, index) => {
                  const isActive = index === activeBanner;
                  const isPrev = index === (activeBanner - 1 + banners.length) % banners.length;
                  const isNext = index === (activeBanner + 1) % banners.length;

                  let translateClass = "";
                  let zIndex = "z-0";
                  let transitionClass = "transition-transform duration-700 ease-in-out";

                  if (isActive) {
                    translateClass = "translate-x-0";
                    zIndex = "z-10";
                  } else if (isPrev) {
                    translateClass = "translate-x-full";
                    zIndex = "z-10";
                  } else {
                    translateClass = "-translate-x-full";
                    zIndex = "z-0";
                    transitionClass = "transition-none";
                  }

                  return (
                    <div
                      key={banner.id}
                      className={`absolute inset-0 ${transitionClass} ${translateClass} ${zIndex}`}
                    >
                      <img
                        src={banner.image}
                        alt="Banner Offer"
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay shading for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent flex flex-col justify-center px-6">
                        <h2 className="text-white text-2xl font-black mb-1">
                          عروض اليوم!
                        </h2>
                        <p className="text-[#f26322] bg-white/90 w-fit px-2 py-0.5 rounded-md text-sm font-bold">
                          خصم يصل لـ 50%
                        </p>
                      </div>
                    </div>
                  );
                })}
                {/* Pagination Indicators */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20">
                  {banners.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeBanner ? "w-4 bg-[#f26322]" : "w-1.5 bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* SUGGESTED RESTAURANTS SECTION */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-[19px] font-bold text-gray-900 dark:text-white">المطاعم المقترحة</h2>
                  <span className="text-[#f26322] text-sm font-bold cursor-pointer">الكل</span>
                </div>
                
                <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 snap-x">
                  {suggested.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedRestaurant(item)}
                      className="min-w-[220px] bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 snap-center flex-shrink-0 cursor-pointer transition-colors"
                    >
                      <div className="h-[120px] relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <h3 className="font-bold text-[15px] dark:text-white">{item.name}</h3>
                          <div className="flex items-center gap-1 text-sm font-bold text-gray-800 dark:text-gray-200">
                            {item.rating} <Star size={14} className="fill-[#fbbf24] text-[#fbbf24] mb-0.5" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 text-[13px] font-medium">
                          <div className="flex items-center gap-1">
                            <Clock size={14} className="inline-block" /> {item.time}
                          </div>
                          <span>{item.fee}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOST ORDERED SECTION */}
              <div className="pb-4">
                <h2 className="text-[19px] font-bold text-gray-900 dark:text-white mb-3">الأكثر طلباً</h2>
                
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1 snap-x">
                    {mostOrdered.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="w-[140px] flex-shrink-0 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 snap-center cursor-pointer pb-2 transition-colors"
                      >
                        <div className="h-[90px] p-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                        <div className="px-2 text-center">
                          <h3 className="font-bold text-[13px] leading-tight mb-1 dark:text-white line-clamp-1">{item.name}</h3>
                          <span className="text-[#f26322] font-semibold text-sm">{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 snap-x">
                    {mostOrdered.slice(3, 6).map((item) => (
                      <div
                        key={item.id}
                        className="w-[140px] flex-shrink-0 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 snap-center cursor-pointer pb-2 transition-colors"
                      >
                        <div className="h-[90px] p-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                        <div className="px-2 text-center">
                          <h3 className="font-bold text-[13px] leading-tight mb-1 dark:text-white line-clamp-1">{item.name}</h3>
                          <span className="text-[#f26322] font-semibold text-sm">{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* GENERAL ITEMS SECTION */}
              <div className="pb-4 mt-2">
                <h2 className="text-[19px] font-bold text-gray-900 dark:text-white mb-3">عروض مميزة</h2>
                <div className="grid grid-cols-2 gap-4">
                  {generalItems.map((item) => (
                    <div key={item.id} className="animated-border-wrapper rounded-2xl flex flex-col h-full bg-gray-100 dark:bg-gray-800">
                      <div className="animated-border-content flex flex-col h-full bg-white dark:bg-gray-900">
                        <div className="w-full aspect-square p-2">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                        </div>
                        <div className="px-3 pb-3 flex-1 flex flex-col justify-end gap-2">
                          <h3 className="font-bold text-[14px] leading-tight text-gray-900 dark:text-white line-clamp-1">{item.name}</h3>
                          <div className="flex items-center justify-between">
                            <span className="text-[#f26322] font-semibold text-[13px]">{item.price} د.ع</span>
                            <button 
                              onClick={() => addToCart(item)}
                              className="w-7 h-7 bg-[#f26322] rounded-full flex items-center justify-center shadow-md shrink-0 active:scale-90 transition-transform"
                            >
                              <Plus size={16} className="text-white" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )}

            {activeTab === "search" && (
              <div className="px-5 mt-32 text-center flex flex-col items-center pb-28">
                <Search size={64} className="text-gray-200 dark:text-gray-700 mb-4" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">البحث</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">ابحث عن مطاعمك وأكلاتك المفضلة هنا.</p>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="px-5 mt-32 text-center flex flex-col items-center pb-28">
                <FileText size={64} className="text-gray-200 dark:text-gray-700 mb-4" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">طلباتي</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">لا توجد طلبات سابقة حتى الآن.</p>
              </div>
            )}

            {activeTab === "cart" && renderCartTab()}

            {activeTab === "account" && (
              <div className="px-5 mt-32 text-center flex flex-col items-center pb-28">
                <User size={64} className="text-gray-200 dark:text-gray-700 mb-4" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">حسابي</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">إعدادات الحساب والعناوين المحفوظة.</p>
              </div>
            )}
          </>
        )}
        </div>

        {/* BOTTOM NAVIGATION FIXED BAR */}
        <div className="w-full bg-white border-t border-gray-100 shadow-[0_-5px_15px_rgba(0,0,0,0.04)] px-6 py-2 flex items-center justify-between z-50 rounded-b-[0] sm:rounded-b-[2.5rem] dark:bg-gray-900 dark:border-gray-800 transition-colors pb-safe shrink-0">
          
          <div 
            onClick={() => { setActiveTab("home"); setSelectedRestaurant(null); }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === "home" && !selectedRestaurant ? "text-[#f26322]" : "text-gray-400 hover:text-gray-500 dark:text-gray-500"}`}
          >
            <div className={`flex items-center justify-center w-12 h-12 ${activeTab === "home" && !selectedRestaurant ? "animated-border-wrapper !rounded-full !p-[2px] !bg-transparent" : "p-[2px]"}`}>
              <div className={`flex items-center justify-center w-full h-full ${activeTab === "home" && !selectedRestaurant ? "animated-border-content !rounded-full bg-white dark:bg-gray-900" : ""}`}>
                <Home size={24} className={activeTab === "home" && !selectedRestaurant ? "max-sm:stroke-[2.5]" : "max-sm:stroke-[2]"} />
              </div>
            </div>
            <span className={`text-[11px] ${activeTab === "home" && !selectedRestaurant ? "font-bold" : "font-medium"}`}>الرئيسية</span>
          </div>

          <div 
            onClick={() => setActiveTab("search")}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === "search" ? "text-[#f26322]" : "text-gray-400 hover:text-gray-500 dark:text-gray-500"}`}
          >
            <div className={`flex items-center justify-center w-12 h-12 ${activeTab === "search" ? "animated-border-wrapper !rounded-full !p-[2px] !bg-transparent" : "p-[2px]"}`}>
              <div className={`flex items-center justify-center w-full h-full ${activeTab === "search" ? "animated-border-content !rounded-full bg-white dark:bg-gray-900" : ""}`}>
                <Search size={24} className={activeTab === "search" ? "max-sm:stroke-[2.5]" : "max-sm:stroke-[2]"} />
              </div>
            </div>
            <span className={`text-[11px] ${activeTab === "search" ? "font-bold" : "font-medium"}`}>البحث</span>
          </div>

          <div 
            onClick={() => { setCheckoutStep("cart"); setActiveTab("cart"); }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors relative ${activeTab === "cart" ? "text-[#f26322]" : "text-gray-400 hover:text-gray-500 dark:text-gray-500"}`}
          >
            <div className={`flex items-center justify-center w-12 h-12 ${activeTab === "cart" ? "animated-border-wrapper !rounded-full !p-[2px] !bg-transparent" : "p-[2px]"}`}>
              <div className={`relative flex items-center justify-center w-full h-full ${activeTab === "cart" ? "animated-border-content !rounded-full bg-white dark:bg-gray-900" : ""}`}>
                <ShoppingCart size={24} className={activeTab === "cart" ? "max-sm:stroke-[2.5]" : "max-sm:stroke-[2]"} />
                {cartTotalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#ef4444] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-gray-900 ring-white z-10">
                    {cartTotalItems}
                  </span>
                )}
              </div>
            </div>
            <span className={`text-[11px] ${activeTab === "cart" ? "font-bold" : "font-medium"}`}>السلة</span>
          </div>

          <div 
            onClick={() => setActiveTab("orders")}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === "orders" ? "text-[#f26322]" : "text-gray-400 hover:text-gray-500 dark:text-gray-500"}`}
          >
            <div className={`flex items-center justify-center w-12 h-12 ${activeTab === "orders" ? "animated-border-wrapper !rounded-full !p-[2px] !bg-transparent" : "p-[2px]"}`}>
              <div className={`flex items-center justify-center w-full h-full ${activeTab === "orders" ? "animated-border-content !rounded-full bg-white dark:bg-gray-900" : ""}`}>
                <FileText size={24} className={activeTab === "orders" ? "max-sm:stroke-[2.5]" : "max-sm:stroke-[2]"} />
              </div>
            </div>
            <span className={`text-[11px] ${activeTab === "orders" ? "font-bold" : "font-medium"}`}>طلباتي</span>
          </div>

          <div 
            onClick={() => setActiveTab("account")}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === "account" ? "text-[#f26322]" : "text-gray-400 hover:text-gray-500 dark:text-gray-500"}`}
          >
            <div className={`flex items-center justify-center w-12 h-12 ${activeTab === "account" ? "animated-border-wrapper !rounded-full !p-[2px] !bg-transparent" : "p-[2px]"}`}>
              <div className={`flex items-center justify-center w-full h-full ${activeTab === "account" ? "animated-border-content !rounded-full bg-white dark:bg-gray-900" : ""}`}>
                <User size={24} className={activeTab === "account" ? "max-sm:stroke-[2.5]" : "max-sm:stroke-[2]"} />
              </div>
            </div>
            <span className={`text-[11px] ${activeTab === "account" ? "font-bold" : "font-medium"}`}>الحساب</span>
          </div>

        </div>

      </div>
    </div>
  );
}
