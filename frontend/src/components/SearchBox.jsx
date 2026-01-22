import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

function SearchBox() {
  const navigate = useNavigate();
  const { keyword: urlKeyword } = useParams();
  const [keyword, setKeyword] = useState(urlKeyword || "");
  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
      setKeyword("");
    } else {
      navigate("/");
    }
  };
  return (
    <form className="ms-auto d-flex gap-2" onSubmit={submitHandler}>
      <input
        type="search"
        className="form-control"
        placeholder="Search..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button className="btn btn-outline-light d-flex align-items-center border-2 text-secondary rounded-pill">
        <FaSearch />
      </button>
    </form>
  );
}

export default SearchBox;
