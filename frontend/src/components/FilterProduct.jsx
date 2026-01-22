import { useNavigate, useParams } from "react-router-dom";
import Rating from "./Rating";
import { useState } from "react";

function FilterProduct() {
  const { sortBy = "price", sortOrder = 1 } = useParams();
  const [lowPrice, setLowPrice] = useState(false);
  const [highPrice, setHighPrice] = useState(false);
  const navigate = useNavigate();
  const lowPriceHandler = (e) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      navigate(`/sort/${sortBy}`);
      setLowPrice(isChecked);
      setHighPrice("");
    } else {
      setLowPrice("");
      navigate("/");
    }
  };
  const highPriceHandler = (e) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      navigate(`/sort/${sortBy}/${sortOrder}`);
      setHighPrice(isChecked);
      setLowPrice("");
    } else {
      setHighPrice("");
      navigate("/");
    }
  };
  return (
    <div className="accordion">
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className="accordion-button text-uppercase text-secondary"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTwo">
            filter by price
          </button>
        </h2>
        <div
          id="collapseTwo"
          className="accordion-collapse collapse show"
          data-bs-parent="#myaccordion">
          <div className="accordion-body vstack gap-2">
            <form className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                className="form-check-input border border-3 border-dark"
                checked={highPrice}
                onChange={highPriceHandler}
              />
              <label className="form-check-label fw-bold bg-info">
                High Price
              </label>
            </form>
            <form className="d-flex align-items-center gap-2">
              <input
                type="checkbox"
                className="form-check-input border border-3 border-dark"
                checked={lowPrice}
                onChange={lowPriceHandler}
              />
              <label className="form-check-label fw-bold bg-info">
                Low Price
              </label>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterProduct;
