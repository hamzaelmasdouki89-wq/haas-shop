import { Helmet } from "react-helmet-async";

function Meta({ title, description, keywords }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
    </Helmet>
  );
}

Meta.defaultProps = {
  title: "Welcome to Haas Shop",
  description: "We sell the high quality electronics products",
  keywords: "electronics, buy electronics, cheap electronics",
};

export default Meta;
