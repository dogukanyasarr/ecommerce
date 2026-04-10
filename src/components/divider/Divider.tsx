import type { DividerProps } from "../../types/Divider";

function Divider({
  color = "bg-gray-200",
  height = "h-px",
  marginY = "my-4",
  className = "",
}: DividerProps) {
  return (
    <div className={`w-full ${height} ${color} ${marginY} ${className}`} />
  );
}

export default Divider;