
import { Code2 } from "lucide-react";

const Logo = () => {
  return (
    <a href="#home" className="flex items-center gap-2 group">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition duration-300">
        <Code2 size={23} className="text-white" />
      </div>

      <span className="text-xl font-extrabold tracking-tight">
        Parmeshwar<span className="text-cyan-400">.</span>
      </span>
    </a>
  );
};

export default Logo;
