import "./ProductCard.css"
import AddToCart from "../AddToCart"
import { useNavigate } from "react-router-dom"
import RatingStars from "../RatingStars"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHeart as faHeartEmpty } from "@fortawesome/free-regular-svg-icons"
import { faHeart as faHeartFilled } from "@fortawesome/free-solid-svg-icons"
const ProductCard = ({ product, toggleFavorite, isFavorited }) => {

  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product?.id}`)}>
      <img src={product?.thumbnail} />
      <h3 key={product?.id}>{product?.title}</h3>
      <h4>{product?.brand}</h4>
      <RatingStars rating={product.rating} />
      <FontAwesomeIcon onClick={(event) => {
        event.stopPropagation();
        toggleFavorite(product.id);
      }} icon={isFavorited ? faHeartFilled : faHeartEmpty} size="2x" />
      <p>Price: ${product?.price}</p>
      <AddToCart product={product} />
    </div>
  )
}

export default ProductCard