import "./ProductDetailCard.css"
import AddToCart from "../AddToCart"
import RatingStars from "../RatingStars"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHeart as faHeartEmpty } from "@fortawesome/free-regular-svg-icons"
import { faHeart as faHeartFilled } from "@fortawesome/free-solid-svg-icons"

const ProductDetailCard = ({ product, toggleFavorite, isFavorited }) => {
  // potentially add a carousel
  return (
    <div className="container">
      <img src={product.thumbnail} alt={product.title} />
      <div className="info-box">
        <h2>{product.title}</h2>
        <h4>{product.brand}</h4>
        <hr />
        <p>Price: ${product.price}</p>
        <RatingStars rating={product.rating} />
        <FontAwesomeIcon onClick={() => toggleFavorite(product.id)} icon={isFavorited ? faHeartFilled : faHeartEmpty} size="2x" />
        <p>Stock: {product.availabilityStatus}</p>
        <p>Description:</p>
        <p>{product.description}</p>
        <AddToCart product={product} />
      </div>
    </div>
  )
}

export default ProductDetailCard