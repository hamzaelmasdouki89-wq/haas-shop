function Paginate({ pages, page, isAdmin = false, keyword = "" }) {
  return (
    pages && (
      <nav
        aria-label="page pagination"
        className="d-flex align-items-center justify-content-center mt-5">
        <ul className="pagination">
          {[...Array(pages).keys()].map((x) => (
            <li
              className={x + 1 === page ? "page-item active" : "page-item"}
              key={x + 1}>
              <a
                href={
                  !isAdmin
                    ? keyword
                      ? `/search/${keyword}/page/${x + 1}`
                      : `/page/${x + 1}`
                    : `/admin/productList/page/${x + 1}`
                }
                className="page-link text-secondary">
                {x + 1}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  );
}

export default Paginate;
