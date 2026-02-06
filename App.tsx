
import React, { useState, useMemo, useEffect } from 'react';
import { AppScreen, Toy, CartItem, RentalOrder, UserProfile } from './types';
import { MOCK_TOYS } from './constants';
import {
  getAllToys,
  getCurrentUser,
  getCurrentUserId,
  isSupabaseConfigured
} from './services';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import AIChat from './pages/AIChat';
import MyRentals from './pages/MyRentals';
import RentalDetail from './pages/RentalDetail';
import Renewal from './pages/Renewal';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import MembershipUpgrade from './pages/MembershipUpgrade';
import DepositMgmt from './pages/account/DepositMgmt';
import PointsCenter from './pages/account/PointsCenter';
import AddressBook from './pages/account/AddressBook';
import SupportCenter from './pages/account/SupportCenter';
import Feedback from './pages/account/Feedback';
import LeaveReview from './pages/LeaveReview';
import Settings from './pages/account/Settings';
import EditProfile from './pages/account/EditProfile';
import AccountSecurity from './pages/account/AccountSecurity';
import AgreementView from './pages/account/AgreementView';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.WELCOME);
  const [toys, setToys] = useState<Toy[]>(MOCK_TOYS);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile>({
    name: '快乐妈妈 Lily',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop',
    level: '黄金会员',
    phone: '138****0001',
    gender: '女',
    birthday: '1992-05-20'
  });
  const [selectedToyId, setSelectedToyId] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<RentalOrder | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [agreementType, setAgreementType] = useState<'service' | 'privacy'>('service');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [initialRentalTab, setInitialRentalTab] = useState<number>(0);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [history, setHistory] = useState<AppScreen[]>([]);
  const [points, setPoints] = useState(1200);

  // 初始化：从数据库加载数据
  useEffect(() => {
    const initializeApp = async () => {
      setIsLoading(true);
      try {
        // 获取当前用户ID
        const uid = await getCurrentUserId();
        setUserId(uid);

        // 获取用户信息
        const userData = await getCurrentUser();
        if (userData) {
          setUser(userData.user);
          setPoints(userData.points);
        }

        // 获取玩具列表
        const toysData = await getAllToys(uid || undefined);
        setToys(toysData);

        console.log('✅ 应用初始化完成', {
          supabaseConfigured: isSupabaseConfigured(),
          userId: uid,
          toysCount: toysData.length,
        });
      } catch (error) {
        console.error('初始化失败:', error);
        // 降级使用 Mock 数据
        setToys(MOCK_TOYS);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  const selectedToy = useMemo(() => toys.find(t => t.id === selectedToyId) || null, [toys, selectedToyId]);

  const toggleFavorite = (id: string) => {
    setToys(prev => prev.map(t => t.id === id ? { ...t, isFavorite: !t.isFavorite } : t));
  };

  const navigateTo = (screen: AppScreen, data?: any) => {
    setHistory(prev => [...prev, currentScreen]);
    if (screen === AppScreen.DETAIL && data) {
      setSelectedToyId(data.id);
    }
    if (screen === AppScreen.CATEGORY && typeof data === 'string') {
      setSelectedCategory(data);
    }
    if (screen === AppScreen.SEARCH_RESULTS && typeof data === 'string') {
      setSearchQuery(data);
    }
    if (screen === AppScreen.RENTALS && typeof data === 'number') {
      setInitialRentalTab(data);
    }
    if (screen === AppScreen.LEAVE_REVIEW && data) {
      setSelectedToyId(data.id);
    }
    if ((screen === AppScreen.RENTAL_DETAIL || screen === AppScreen.RENEWAL) && data) {
      setSelectedOrder(data);
    }
    if (screen === AppScreen.CHECKOUT && data) {
      setCheckoutItems(Array.isArray(data) ? data : [data]);
    }
    if (screen === AppScreen.AGREEMENTS && data) {
      setAgreementType(data);
    }
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prevScreen = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen(AppScreen.HOME);
    }
  };

  const addToCart = (toy: Toy) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === toy.id);
      if (existing) {
        return prev.map(item => item.id === toy.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...toy, quantity: 1, rentalPeriod: '1个月' }];
    });
    navigateTo(AppScreen.CART);
  };

  const clearCart = () => setCart([]);

  // 刷新玩具数据
  const refreshToys = async () => {
    try {
      const toysData = await getAllToys(userId || undefined);
      setToys(toysData);
    } catch (error) {
      console.error('刷新玩具数据失败:', error);
    }
  };

  const renderScreen = () => {
    // 显示加载状态
    if (isLoading && currentScreen === AppScreen.WELCOME) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-900">
          <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 text-sm">正在加载...</p>
        </div>
      );
    }

    switch (currentScreen) {
      case AppScreen.WELCOME:
        return (
          <Welcome
            onStart={() => setCurrentScreen(AppScreen.HOME)}
            onLoginSuccess={(userData, points) => {
              setUser(userData);
              setPoints(points);
              // 触发一次玩具刷新以更新收藏状态
              refreshToys();
            }}
          />
        );
      case AppScreen.HOME:
        return <Home
          toys={toys}
          onSelectToy={(toy) => navigateTo(AppScreen.DETAIL, toy)}
          onOpenAI={() => navigateTo(AppScreen.AI_CHAT)}
          onSelectCategory={(catName) => navigateTo(AppScreen.CATEGORY, catName)}
          onUpgradeMember={() => navigateTo(AppScreen.MEMBERSHIP)}
          onNavigate={navigateTo}
        />;
      case AppScreen.SEARCH_RESULTS:
        return <SearchResults toys={toys} query={searchQuery} onBack={goBack} onSelectToy={(toy) => navigateTo(AppScreen.DETAIL, toy)} />;
      case AppScreen.CATEGORY:
        return <Category toys={toys} onBack={goBack} onSelectToy={(toy) => navigateTo(AppScreen.DETAIL, toy)} initialCategory={selectedCategory} />;
      case AppScreen.DETAIL:
        return selectedToy ? (
          <ProductDetail
            toy={selectedToy}
            onBack={goBack}
            onAddToCart={addToCart}
            onRentNow={(toyWithPeriod) => navigateTo(AppScreen.CHECKOUT, toyWithPeriod)}
            onToggleFavorite={() => toggleFavorite(selectedToy.id)}
          />
        ) : null;
      case AppScreen.CART:
        return <Cart cartItems={cart} setCartItems={setCart} onBack={goBack} onCheckout={(items) => navigateTo(AppScreen.CHECKOUT, items)} />;
      case AppScreen.PROFILE:
        return <Profile onBack={goBack} onNavigate={navigateTo} points={points} user={user} toys={toys} />;
      case AppScreen.RENTALS:
        return <MyRentals onBack={goBack} onSelectOrder={(order) => navigateTo(AppScreen.RENTAL_DETAIL, order)} onRenewOrder={(order) => navigateTo(AppScreen.RENEWAL, order)} onNavigate={navigateTo} initialTab={initialRentalTab} />;
      case AppScreen.RENTAL_DETAIL:
        return selectedOrder ? <RentalDetail order={selectedOrder} onBack={goBack} onRenew={() => navigateTo(AppScreen.RENEWAL, selectedOrder)} onNavigate={navigateTo} /> : null;
      case AppScreen.RENEWAL:
        return selectedOrder ? <Renewal order={selectedOrder} onBack={goBack} onComplete={() => navigateTo(AppScreen.RENTALS, 0)} /> : null;
      case AppScreen.CHECKOUT:
        return <Checkout items={checkoutItems} onBack={goBack} onOrderPlaced={() => { clearCart(); navigateTo(AppScreen.ORDER_SUCCESS); }} />;
      case AppScreen.ORDER_SUCCESS:
        return <OrderSuccess onGoRentals={() => navigateTo(AppScreen.RENTALS, 0)} onGoHome={() => setCurrentScreen(AppScreen.HOME)} />;
      case AppScreen.MEMBERSHIP:
        return <MembershipUpgrade onBack={goBack} onComplete={() => setCurrentScreen(AppScreen.PROFILE)} />;
      case AppScreen.AI_CHAT:
        return <AIChat onBack={goBack} />;
      case AppScreen.DEPOSIT:
        return <DepositMgmt onBack={goBack} />;
      case AppScreen.POINTS:
        return <PointsCenter onBack={goBack} points={points} setPoints={setPoints} />;
      case AppScreen.ADDRESS:
        return <AddressBook onBack={goBack} />;
      case AppScreen.SUPPORT:
        return <SupportCenter onBack={goBack} onChat={() => navigateTo(AppScreen.AI_CHAT)} />;
      case AppScreen.FEEDBACK:
        return <Feedback onBack={goBack} />;
      case AppScreen.LEAVE_REVIEW:
        return selectedToy ? <LeaveReview toy={selectedToy} onBack={goBack} /> : null;
      case AppScreen.SETTINGS:
        return <Settings onBack={goBack} onNavigate={navigateTo} />;
      case AppScreen.EDIT_PROFILE:
        return <EditProfile user={user} setUser={setUser} onBack={goBack} />;
      case AppScreen.ACCOUNT_SECURITY:
        return <AccountSecurity user={user} onBack={goBack} />;
      case AppScreen.AGREEMENTS:
        return <AgreementView type={agreementType} onBack={goBack} />;
      default:
        return <Home toys={toys} onSelectToy={(toy) => navigateTo(AppScreen.DETAIL, toy)} onOpenAI={() => navigateTo(AppScreen.AI_CHAT)} onSelectCategory={(catName) => navigateTo(AppScreen.CATEGORY, catName)} onUpgradeMember={() => navigateTo(AppScreen.MEMBERSHIP)} onNavigate={navigateTo} />;
    }
  };

  const hiddenNavScreens = [
    AppScreen.WELCOME, AppScreen.DETAIL, AppScreen.AI_CHAT, AppScreen.DEPOSIT, AppScreen.POINTS, AppScreen.ADDRESS,
    AppScreen.SUPPORT, AppScreen.FEEDBACK, AppScreen.RENTALS, AppScreen.RENTAL_DETAIL, AppScreen.RENEWAL, AppScreen.CHECKOUT,
    AppScreen.ORDER_SUCCESS, AppScreen.MEMBERSHIP, AppScreen.SETTINGS, AppScreen.SEARCH_RESULTS, AppScreen.EDIT_PROFILE,
    AppScreen.ACCOUNT_SECURITY, AppScreen.AGREEMENTS, AppScreen.LEAVE_REVIEW
  ];
  const showNav = !hiddenNavScreens.includes(currentScreen);

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl min-h-screen overflow-x-hidden pb-20 overflow-y-auto">
        {renderScreen()}
        {showNav && <Navigation currentScreen={currentScreen} setScreen={setCurrentScreen} />}
        {currentScreen === AppScreen.HOME && (
          <button onClick={() => navigateTo(AppScreen.AI_CHAT)} className="fixed bottom-24 right-6 bg-primary text-slate-900 p-3 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all z-40">
            <span className="material-symbols-outlined text-[28px]">smart_toy</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
