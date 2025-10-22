import { useEffect, useRef } from "react";
import type { Dimension } from "../types/Dimension";
import Menu from "./Menu";

// interface PaneProps {
//   children: React.ReactNode;
// }

const dimension: Dimension = { width: 0, height: 0, x: 0, y: 0 };
const makeMenu: () => Dimension = () => ({
  width: 0,
  height: 0,
  x: Math.random() * dimension.width,
  y: Math.random() * dimension.height,
});

const childrenDim: Dimension[] = [makeMenu()];

const eventHook=(id:number)=>{
    childrenDim[id].x+=10
}

const Pane = () => {
  const elementRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (elementRef.current) {
      dimension.width = elementRef.current.offsetWidth;
      dimension.height = elementRef.current.offsetHeight;
      const rect = elementRef.current.getBoundingClientRect();
      console.log("Element dimensions:", {
        width: dimension.width,
        height: dimension.height,
        rect,
      });
    }
  }, []);
  console.log("===========")
  return (
    <div ref={elementRef} className="absolute left-0 top-0 w-full h-full">
      {childrenDim.map((d,id)=> <Menu dimension={d} id={id} eventHook={eventHook} ></Menu>)}
    </div>
  );
};

export default Pane;
