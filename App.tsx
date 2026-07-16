import React, { useState } from 'react';
import ProductList from './Products/Products';
import Product_Add from './Products/Product_Add';
import ProductDetail from './Products/Product_Detail';
import ProductSearch from './Products/Product_Search';
import { BottomNavigation, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'ProductList', title: 'Products', focusedIcon: 'format-list-bulleted' },
    { key: 'Product_Add', title: 'Add', focusedIcon: 'plus' },
    { key: 'ProductSearch', title: 'Search', focusedIcon: 'magnify' },
    { key: 'Product_Detail', title: 'Detail', focusedIcon: 'information' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    ProductList: ProductList,
    Product_Add: Product_Add,
    ProductSearch: ProductSearch,
    Product_Detail: ProductDetail,
  });

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          barStyle={{ backgroundColor: '#fff' }}
          activeColor="#2196F3"
        />
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;
