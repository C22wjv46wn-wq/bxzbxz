import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import { HerderHome } from './pages/herder/HerderHome';
import { HerderRelease } from './pages/herder/HerderRelease';
import { HerderOffers } from './pages/herder/HerderOffers';
import { HerderTransaction } from './pages/herder/HerderTransaction';
import { HerderMy } from './pages/herder/HerderMy';
import { HerderMyLivestock } from './pages/herder/HerderMyLivestock';
import { BuyerHome } from './pages/buyer/BuyerHome';
import { BuyerLivestockDetail } from './pages/buyer/BuyerLivestockDetail';
import { BuyerCreateOffer } from './pages/buyer/BuyerCreateOffer';
import { BuyerOffers } from './pages/buyer/BuyerOffers';
import { BuyerOrders } from './pages/buyer/BuyerOrders';
import { BuyerMy } from './pages/buyer/BuyerMy';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminAudit } from './pages/admin/AdminAudit';
import { AdminTransactions } from './pages/admin/AdminTransactions';
import { AdminFinance } from './pages/admin/AdminFinance';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/herder/home" element={<HerderHome />} />
        <Route path="/herder/release" element={<HerderRelease />} />
        <Route path="/herder/offers" element={<HerderOffers />} />
        <Route path="/herder/transaction" element={<HerderTransaction />} />
        <Route path="/herder/my" element={<HerderMy />} />
        <Route path="/herder/my-livestock" element={<HerderMyLivestock />} />
        <Route path="/herder/livestock/:id" element={<HerderMyLivestock />} />
        
        <Route path="/buyer/home" element={<BuyerHome />} />
        <Route path="/buyer/livestock/:id" element={<BuyerLivestockDetail />} />
        <Route path="/buyer/offer/:id" element={<BuyerCreateOffer />} />
        <Route path="/buyer/offers" element={<BuyerOffers />} />
        <Route path="/buyer/orders" element={<BuyerOrders />} />
        <Route path="/buyer/order/:id" element={<BuyerOrders />} />
        <Route path="/buyer/my" element={<BuyerMy />} />
        
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/audit" element={<AdminAudit />} />
        <Route path="/admin/transactions" element={<AdminTransactions />} />
        <Route path="/admin/finance" element={<AdminFinance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
