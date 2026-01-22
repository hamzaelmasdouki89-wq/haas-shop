import { useEffect, useState } from "react";
import {
  useGetProductQuery,
  useUpdateProductMutation,
  useUploadProductImageMutation,
} from "../slices/productApiSlice";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

function CreateProductScreen() {
  const { id: productId } = useParams();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [rating, setRating] = useState("");
  const [numReviews, setNumReviews] = useState("");

  const { data: product } = useGetProductQuery(productId);

  const navigate = useNavigate();

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setBrand(product.brand);
      setCategory(product.category);
      setPrice(product.price);
      setCountInStock(product.countInStock);
      setRating(product.rating);
      setNumReviews(product.numReviews);
    }
  }, [product]);

  const [updateProduct] = useUpdateProductMutation();

  const [uploadProductImage] = useUploadProductImageMutation();

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res.message);
      setImage(res.image);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  const updateProductHandler = async (e) => {
    e.preventDefault();
    try {
      await updateProduct({
        _id: productId,
        name,
        image,
        description,
        brand,
        category,
        price,
        countInStock,
        rating,
        numReviews,
      }).unwrap();
      toast.success("Product Update Successfully!");
      navigate("/admin/productList");
    } catch (err) {
      console.log(err.message);
      toast.error("Something Wrong!");
    }
  };
  return (
    <div className="container py-5 min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm border-0 w-100" style={{ maxWidth: 480 }}>
        <div className="card-body p-5">
          <h2 className="fw-bold mb-4 text-center" style={{ letterSpacing: '-1px' }}>Update Product</h2>
          <form>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                placeholder="Image URL"
                className="form-control mb-2"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
              <input
                type="file"
                className="form-control"
                onChange={uploadFileHandler}
              />
            </div>
            <div className="mb-3">
              <textarea
                className="form-control"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Count in Stock"
                value={countInStock}
                onChange={(e) => setCountInStock(Number(e.target.value))}
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              />
            </div>
            <div className="mb-4">
              <input
                type="number"
                className="form-control"
                placeholder="Number of Reviews"
                value={numReviews}
                onChange={(e) => setNumReviews(Number(e.target.value))}
              />
            </div>
            <button
              type="button"
              className="btn btn-dark w-100 fw-semibold py-2"
              onClick={updateProductHandler}
            >
              Update Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateProductScreen;
