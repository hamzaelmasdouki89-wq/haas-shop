export default function Logo({ style, className }) {
  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", ...style }}
      aria-label="HaasShop logo">
      <span
        style={{
          fontFamily: "Montserrat, Arial, sans-serif",
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "1.8rem",
          color: "#111",
          letterSpacing: "-1px",
          lineHeight: 1,
        }}>
        Torat-
      </span>
      <span
        style={{
          fontFamily: "Montserrat, Arial, sans-serif",
          fontWeight: 400,
          fontStyle: "normal",
          fontSize: "1.8rem",
          color: "#777",
          marginLeft: 2,
          letterSpacing: "-1px",
          lineHeight: 1,
        }}>
        Bladi
      </span>
    </span>
  );
}
