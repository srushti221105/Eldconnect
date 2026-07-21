import { FaHeart } from "react-icons/fa";

const Logo = () => {
  return (
    <div className="flex flex-col items-center">

      <div className="relative w-44 h-44 flex items-center justify-center">

        <div className="absolute w-44 h-44 rounded-full bg-[#FFE79C]"></div>

        <div className="absolute w-36 h-36 rounded-full bg-[#FFD55C]"></div>

        <div className="absolute w-24 h-24 rounded-full bg-[#FFC107] flex items-center justify-center shadow-xl">

          <FaHeart className="text-[#0A2E63] text-4xl"/>

        </div>

      </div>

      <h2 className="mt-10 text-[34px] font-extrabold text-[#0A2E63]">
        ElderCare Connect
      </h2>

      <p className="mt-2 text-gray-500 text-lg">
        Compassion • Care • Connect
      </p>

    </div>
  );
};

export default Logo;