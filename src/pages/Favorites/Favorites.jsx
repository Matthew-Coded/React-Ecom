import React, { useState, useEffect } from 'react'
import ProductList from '../../components/ProductList/ProductList';
import './Favorites.css';

const Favorites = ({ toggleFavorite, favorites }) => {

  const [favoriteProducts, setFavoriteProducts] = useState([]);

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      try {
        const productPromises = favorites.map(id => fetch(`https://dummyjson.com/products/${id}`).then(res => res.json()));

        const products = await Promise.all(productPromises);
        setFavoriteProducts(products);
      } catch (err) {
        console.error('Error fetching favorite products:', err);
      }

    }
    fetchFavoriteProducts();
  }, [favorites]);

  return (
    <div className="favorites-page">
      <h1 className="favorites-title">My Favorites</h1>
      {
        favoriteProducts && favoriteProducts.length > 0 ? (
          <ProductList
            products={favoriteProducts}
            favorites={favorites}
            toggleFavorite={toggleFavorite} />
        ) : (
          <div className="favorites-empty">You have not favorited any products yet.</div>
        )
      }
    </div>
  )
}

export default Favorites