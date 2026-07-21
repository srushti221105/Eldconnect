import { motion } from "framer-motion";

const RoleCard = ({ title, icon, bg, iconBg }) => {

  return (

    <motion.div

      whileHover={{
        scale:1.05,
        y:-8
      }}

      whileTap={{
        scale:.95
      }}

      className={`${bg} rounded-[26px] h-44 w-40 cursor-pointer flex flex-col justify-center items-center shadow-sm transition-all`}

    >

      <div className={`${iconBg} h-16 w-16 rounded-full flex items-center justify-center text-white text-3xl`}>

        {icon}

      </div>

      <h2 className="mt-5 font-semibold text-lg">

        {title}

      </h2>

    </motion.div>

  );

};

export default RoleCard;