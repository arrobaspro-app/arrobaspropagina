import { motion } from "framer-motion";
import { Users } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const UserCounter = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center justify-center gap-2 py-4"
    >
      <Users className="w-5 h-5 text-primary" />
      <span className="text-foreground text-sm sm:text-base font-medium">
        Mais de <AnimatedCounter target={732} prefix="" suffix="" /> pecuaristas já estão usando o Arrobas PRO
      </span>
    </motion.div>
  );
};

export default UserCounter;
