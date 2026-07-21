import Logo from "../common/Logo";

const LeftPanel = () => {
  return (
    <div className="w-[42%] bg-[#FFF8E6] px-12 py-16 flex flex-col justify-between">

      <div>

        <h1 className="text-[52px] font-black text-[#0A2E63]">
          Welcome Back!
        </h1>

        <p className="text-gray-500 mt-3 text-xl">
          Login to continue your care journey.
        </p>

      </div>

      <Logo/>

      <div className="flex justify-center gap-3 flex-wrap">

        <div className="bg-white rounded-full px-5 py-3 shadow">
          Trusted Care
        </div>

        <div className="bg-white rounded-full px-5 py-3 shadow">
          Family Connected
        </div>

        <div className="bg-white rounded-full px-5 py-3 shadow">
          24/7 Support
        </div>

      </div>

    </div>
  );
};

export default LeftPanel;