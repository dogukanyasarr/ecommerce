import { X } from "lucide-react";

function InfoBar() {
  return (
    <div className="bg-black text-white text-sm py-2 px-6 flex items-center justify-between">

      <p className="text-center flex-1">
        Sign up and get 20% off to your first order.{" "}
        <span className="underline cursor-pointer">Sign Up Now</span>
      </p>

      <button className="flex items-center justify-center bg-transparent p-1 m-0 border-none outline-none focus:outline-none">
        <X size={18} strokeWidth={3} />
      </button>

    </div>
  );
}

export default InfoBar;