
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import ProductDetailCard from "../../components/ProductDetailCard/ProductDetailCard"
import ReviewList from "../../components/ReviewList/ReviewList";
import "./ProductDetail.css";

const ProductDetail = ({favorites, toggleFavorite}) => {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  // const params = useParams();
  // console.log(params)
  // console.log(params.id)

  useEffect(()=>{

    const getProduct = async () => {
      try{
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if(!response.ok){
          throw new Error('ERROR '+ response);
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error(err)
      }
    }

    getProduct();

  },[]);

  // {/* InClass Practice: Create a card component to display the product information in detail */}
  return (
    <div className="product-detail-page">
      <ProductDetailCard product={product} toggleFavorite={toggleFavorite} isFavorited={favorites.includes(product.id)}/> 
      <div className="review-section">
        <ReviewList reviews={product?.reviews}/>
      </div>
    </div>
  )
}

export default ProductDetail