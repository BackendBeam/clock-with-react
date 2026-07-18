import { useState, useEffect } from "react";

function Clock({
  color = "yellow",
  backgroundColor = "black",
}) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          width: "350px",
          height: "120px",
          backgroundColor: backgroundColor,
          color: color,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "10px",
          fontSize: "3rem",
          fontWeight: "bold",
          fontFamily: "monospace",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        {time.toLocaleTimeString()}
      </div>
    </div>
  );
}

export default Clock;