import LatestProduct from "../components/LatestProduct";
import { useGetProductsQuery } from "../slices/productApiSlice";
import { useNavigate, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
import Paginate from "../components/Paginate";
import Meta from "../components/Meta";
function HomeScreen() {
  const { page, keyword, sortBy, sortOrder, filter } = useParams();
  const { data, isLoading, error } = useGetProductsQuery({
    page,
    keyword,
    sortBy,
    sortOrder,
    filter,
  });
  console.log(data);
  
  
  const navigate = useNavigate();
  // const userInfo = useSelector((state) => state.auth && state.auth.userInfo ? state.auth.userInfo : null);

  return (
    <>
      <Meta title="Welcome to HaasShop.com" />
      <section className="bg-white py-5 text-center">
        <div className="container">
          <h1 className="display-4 fw-semibold mb-3">
            Modern Essentials, Ethically Made
          </h1>
          <p className="lead mb-4 mx-auto">
            Discover timeless wardrobe staples designed for everyday comfort and
            style. Shop responsibly, wear confidently.
          </p>
          <button onClick={() => navigate("/")} className="btn btn-dark btn-lg">
            Shop Now
          </button>
        </div>
      </section>
      {isLoading ? (
        <div className="d-flex justify-content-center align-items-center h-100">
          <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center mx-auto my-5">
          {error?.data?.message || error?.error}
        </div>
      ) : (
        <section className="container my-5">
          <h2 className="fw-bold mb-4 text-start">Latest Products</h2>
          <div className="row g-4">
            {data.products.map((product) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex align-items-stretch"
                key={product._id}
                style={{ marginBottom: "0" }}>
                <div className="w-100 d-flex justify-content-center align-items-center h-100">
                  <LatestProduct product={product} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <Paginate
              pages={data.pages}
              page={data.page}
              keyword={keyword ? keyword : ""}
            />
          </div>
        </section>
      )}
    </>
  );
}

export default HomeScreen;
