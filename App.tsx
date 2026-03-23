import React, { useState, useEffect } from 'react';
import { Header } from './components/Shared';
import { LandingPage } from './components/LandingPage';
import { OrderFormPage } from './components/OrderFormPage';
import { SuccessPage } from './components/SuccessPage';
import { OrderDetailsPage } from './components/OrderDetailsPage';
import { ViewState, Order } from './types';

function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Reset scroll position when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleCreateOrder = () => setView('FORM');
  const handleCancelOrder = () => setView('LANDING');
  
  const handleSubmitSuccess = (order: Order) => {
    setCurrentOrder(order);
    setView('SUCCESS');
  };

  const handleViewDetails = () => setView('DETAILS');
  
  const handleCreateNew = () => {
    setCurrentOrder(null);
    setView('FORM');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <Header />
      
      <main className="container mx-auto">
        {view === 'LANDING' && (
          <LandingPage onCreateOrder={handleCreateOrder} />
        )}
        
        {view === 'FORM' && (
          <OrderFormPage 
            onCancel={handleCancelOrder} 
            onSubmitSuccess={handleSubmitSuccess} 
          />
        )}
        
        {view === 'SUCCESS' && currentOrder && (
          <SuccessPage 
            order={currentOrder}
            onCreateNew={handleCreateNew}
            onViewDetails={handleViewDetails}
          />
        )}
        
        {view === 'DETAILS' && currentOrder && (
          <OrderDetailsPage 
            order={currentOrder}
            onBack={() => setView('LANDING')}
            onCreateNew={handleCreateNew}
          />
        )}
      </main>
    </div>
  );
}

export default App;