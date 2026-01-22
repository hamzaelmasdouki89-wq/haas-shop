import { useNavigate, useParams } from "react-router-dom";
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from "../slices/productApiSlice";

import { IoCreate } from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import { TbListDetails } from "react-icons/tb";
import { MdDeleteForever } from "react-icons/md";
import Paginate from "../components/Paginate";

function ProductsListScreen() {
  const { page } = useParams();
  const { data, isLoading, error, refetch } = useGetProductsQuery({ page });
  const [deleteProduct] = useDeleteProductMutation();
  const navigate = useNavigate();

  const deleteHandler = async (id) => {
    if (window.confirm("Are Sure!"))
      try {
        await deleteProduct(id);
        refetch();
      } catch (err) {
        console.log(err.message);
      }
  };
  return (
    <div className="container py-5 min-vh-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0" style={{ letterSpacing: '-1px' }}>Products</h2>
        <button
          className="btn btn-dark fw-semibold"
          onClick={() => navigate("/admin/createProduct")}
        >
          <span className="d-flex align-items-center">
            <IoCreate className="me-2" /> Create Product
          </span>
        </button>
      </div>
      {isLoading ? (
        <div className="spinner-border d-flex my-5 mx-auto text-primary" role="status">
          <span className="visually-hidden"></span>
        </div>
      ) : error ? (
        <div className="card bg-danger mt-4 d-flex align-items-center justify-content-center border-0 shadow-sm">
          <div className="card-body">
            <div className="card-text text-light">
              {error?.data?.message || error?.error}
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Product ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Brand</th>
                    <th>Details</th>
                    <th>Update</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {data.products.map((product) => (
                    <tr key={product._id}>
                      <td className="text-secondary small">{product._id}</td>
                      <td className="text-secondary small">{product.name}</td>
                      <td className="text-secondary small">${product.price}</td>
                      <td className="text-secondary small">{product.category}</td>
                      <td className="text-secondary small">{product.brand}</td>
                      <td>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => navigate(`/${product._id}`)}
                        >
                          <TbListDetails />
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => navigate(`/admin/${product._id}/update`)}
                        >
                          <FaEdit />
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => deleteHandler(product._id)}
                        >
                          <MdDeleteForever />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      <div className="mt-4">
        <Paginate pages={data?.pages} page={data?.page} isAdmin={true} />
      </div>
    </div>
  );
}

export default ProductsListScreen;
