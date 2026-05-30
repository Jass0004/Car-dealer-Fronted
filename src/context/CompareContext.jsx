import { createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';

const CompareContext = createContext(null);

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within CompareProvider');
  }
  return context;
};

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = (car) => {
    if (compareList.length >= 4) {
      toast.warning('You can compare up to 4 cars at a time');
      return;
    }
    if (compareList.find((c) => c._id === car._id)) {
      toast.info('Car already in comparison list');
      return;
    }
    setCompareList((prev) => [...prev, car]);
    toast.success(`${car.title} added to comparison`);
  };

  const removeFromCompare = (carId) => {
    setCompareList((prev) => prev.filter((c) => c._id !== carId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (carId) => {
    return compareList.some((c) => c._id === carId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export default CompareContext;
