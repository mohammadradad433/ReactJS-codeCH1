import useInView from "./useInView";

export default function InViewDemo() {
  const { ref, isInView } = useInView({
    threshold: 0.5,
  });

  return (
    <div style={{ height: "150vh", paddingTop: 200 }}>
      <h2>Scroll Down</h2>

      <div
        ref={ref}
        style={{
          height: 200,
          width: 200,
          background: isInView ? "green" : "red",
          transition: "0.3s",
        }}
      >
        {isInView ? "Visible" : "Not visible"}
      </div>
    </div>
  );
}