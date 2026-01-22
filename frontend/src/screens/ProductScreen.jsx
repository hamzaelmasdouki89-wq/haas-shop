import { Link, useNavigate, useParams } from "react-router-dom";
import Rating from "../components/Rating";
import {
  useCreateReviewMutation,
  useGetProductQuery,
} from "../slices/productApiSlice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import { toast } from "react-toastify";
import Meta from "../components/Meta";

function ProductScreen() {
  const { id: productId } = useParams();
  const {
    data: product,
    isLoading,
    error,
    refetch,
  } = useGetProductQuery(productId);
  const [createReview, { isLoading: isReviewsLoading }] =
    useCreateReviewMutation();
  const { userInfo } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const addToCartHanddler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success("Review added");
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error("Product Already Reviewed");
    }
  };
  return (
    <div className="container my-5">
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={(e) => {
          e.preventDefault();
          navigate(-1);
        }}
      >
        &larr; Go Back
      </button>
      {isLoading ? (
        <div className="d-flex justify-content-center align-items-center my-5">
          <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center">
          {error?.data?.message || error?.error}
        </div>
      ) : (
        <>
          <div className="row g-5">
            <div className="col-lg-5 col-md-6">
              <div className="card border-0 shadow-sm mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ objectFit: "cover", maxHeight: "420px" }}
                />
              </div>
              <Meta title={product.name} />
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 mb-4">
                <div className="card-body">
                  <h2 className="card-title fs-3 fw-bold mb-2">{product.name}</h2>
                  <div className="mb-2 text-muted">Brand: {product.brand}</div>
                  <div className="mb-2 fs-5">
                    Price: <span className="fw-bold">${product.price}</span>
                  </div>
                  <div className="mb-2 d-flex align-items-center gap-2">
                    Rating: <Rating value={product.rating} />
                  </div>
                  <p className="card-text text-secondary mt-3">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-12">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <div className="mb-3">
                    <span className="fw-bold">Status:</span>{" "}
                    {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
                  </div>
                  {product.countInStock > 0 && (
                    <div className="mb-3">
                      <label htmlFor="qty" className="form-label">
                        Qty
                      </label>
                      <select
                        id="qty"
                        className="form-select"
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                      >
                        {[...Array(product.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  <button
                    className="btn btn-dark w-100"
                    onClick={addToCartHanddler}
                    disabled={product.countInStock === 0}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-5">
            <div className="col-md-6">
              <h3 className="fw-bold mb-3">Reviews</h3>
              {product.reviews.length === 0 && (
                <div className="alert alert-info">No reviews for now</div>
              )}
              <div className="list-group mb-4">
                {product.reviews.map((review) => (
                  <div className="list-group-item" key={review._id}>
                    <strong>
                      {review.firstName + " " + review.lastName}
                    </strong>
                    <Rating value={review.rating} />
                    <p className="mb-1 small text-muted">
                      {review.createdAt.substring(0, 10)}
                    </p>
                    <p>{review.comment}</p>
                  </div>
                ))}
              </div>
              <div className="card border-0 shadow-sm p-3">
                <h5 className="fw-semibold mb-3">Write a Customer Review</h5>
                {isReviewsLoading && (
                  <div className="d-flex justify-content-center align-items-center my-3">
                    <div className="spinner-border text-secondary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                )}
                {userInfo ? (
                  <form onSubmit={submitHandler}>
                    <div className="mb-3">
                      <label className="form-label">Rating</label>
                      <select
                        className="form-select"
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                      >
                        <option value="">Select....</option>
                        <option value="1">1- Poor</option>
                        <option value="2">2- Fair</option>
                        <option value="3">3- Good</option>
                        <option value="4">4- Very Good</option>
                        <option value="5">5- Excellent</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Comment</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Write comment ...."
                      ></textarea>
                    </div>
                    <button
                      disabled={isReviewsLoading}
                      type="submit"
                      className="btn btn-outline-dark"
                    >
                      Submit
                    </button>
                  </form>
                ) : (
                  <div className="alert alert-warning">
                    Please <Link to="/login">login</Link> to write a review.
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProductScreen;
