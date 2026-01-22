import Rating from "./Rating";
import { useNavigate } from "react-router-dom";

function LatestProduct({ product }) {
  const navigate = useNavigate();
  return (
    <div
      className="product-card d-flex flex-column justify-content-center align-items-center text-center mx-auto bg-white"
      onClick={() => navigate(`/${product._id}`)}
      style={{cursor:'pointer',width:'100%',maxWidth:'340px',minHeight:'340px',background:'#fff',transition:'box-shadow 0.2s',boxShadow:'0 1px 8px rgba(0,0,0,0.03)',border:'none',overflow:'hidden'}}
    >
      <div className="w-100 d-flex justify-content-center align-items-center mb-2" style={{aspectRatio:'1/1',background:'#f5f5f5',overflow:'hidden'}}>
        <img
          src={product.image}
          alt={product.name}
          style={{width:'100%',height:'100%',objectFit:'cover',transition:'transform 0.2s',maxWidth:'100%',maxHeight:'100%'}}
          className="product-img"
        />
      </div>
      <div className="d-flex flex-column align-items-center w-100 gap-1 px-2" style={{paddingBottom:'8px'}}>
        <div className="fw-bold text-dark text-truncate w-100" style={{fontSize:'1.05rem'}}>{product.name}</div>
        <div className="text-secondary mb-1" style={{fontSize:'1rem'}}>${product.price}</div>
        <div className="d-flex align-items-center justify-content-center gap-2" style={{fontSize:'0.95rem',color:'#888'}}>
          <Rating value={product.rating} />
          <span style={{fontSize:'0.95rem',color:'#888'}}>({product.numReviews})</span>
        </div>
        {product.numReviews > 100 && (
          <span className="bg-light text-dark px-2 py-1 rounded-1 mt-1" style={{fontSize:'0.85rem'}}>Bestseller</span>
        )}
      </div>
      <style>{`
        .product-card:hover .product-img {
          transform: scale(1.04);
        }
      `}</style>
    </div>
  );
}

export default LatestProduct;
