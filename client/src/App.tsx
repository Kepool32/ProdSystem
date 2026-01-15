import { useEffect, useRef } from 'react';
import { useProductStore } from '@/store/productStore';
import { useNoCopy } from '@/hooks/useNoCopy';
import ProductForm from '@/components/ProductForm';
import ProductList from '@/components/ProductList';
import Statistics from '@/components/Statistics';
import BoxList from '@/components/BoxList';
import ReportButton from '@/components/ReportButton';
import NotificationContainer from '@/components/NotificationContainer';
import './App.css';
import '@/styles/common.css';

function App() {
  const { fetchProducts, fetchBoxes, fetchStatistics } = useProductStore();
  const appRef = useRef<HTMLDivElement>(null);
  useNoCopy(appRef);

  useEffect(() => {
    fetchProducts();
    fetchBoxes();
    fetchStatistics();
    
    const interval = setInterval(() => {
      fetchStatistics();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app" ref={appRef}>
      <header className="app-header">
        <h1>Система управления продуктами</h1>
      </header>
      
      <main className="app-main">
        <div className="app-content">
          <div className="left-panel">
            <ProductForm />
            <Statistics />
            <ReportButton />
          </div>
          
          <div className="right-panel">
            <ProductList />
            <BoxList />
          </div>
        </div>
      </main>
      <NotificationContainer />
    </div>
  );
}

export default App;
