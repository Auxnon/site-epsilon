import { useEffect, useState } from "react";
import type { Dimension } from "../types/Dimension";

const Menu = (props: {
  id: number;
  dimension: Dimension;
  eventHook: (id: number) => void;
}) => {
  // const [position, setPosition] = useState({ top: 0, left: 0 });
  const [color, setColor] = useState("ff0000");
  const handlePointerDown = () => {
    setColor(color === "ff0000" ? "00ff00" : "ff0000");
    props.eventHook(props.id);
  };

  // const generateRandomPosition = () => {
  //   const containerWidth = window.innerWidth;
  //   const containerHeight = window.innerHeight;
  //
  //   const randomTop = Math.floor(Math.random() * (containerHeight - 50)); // Subtract element height
  //   const randomLeft = Math.floor(Math.random() * (containerWidth - 50)); // Subtract element width
  //
  //   setPosition({ top: randomTop, left: randomLeft });
  // };
  useEffect(() => {
    // generateRandomPosition(); // Set initial random position on component mount
  }, []);
  const style = {
    left: `${props.dimension.x}px`,
    top: `${props.dimension.y}px`,
  };

  // console.log(props.id,"test" + Math.random());
  return (
    <div
      onPointerDown={handlePointerDown}
      className="bg-blue-400 absolute"
      style={style}
    >
      {"menu"}
    </div>
  );
};
export default Menu;
