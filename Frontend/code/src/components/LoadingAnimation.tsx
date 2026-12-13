import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function LoadingAnimation({ label = "Analyzing your requirements..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ rotate: { duration: 2, repeat: Infinity, ease: "linear" }, scale: { duration: 1.2, repeat: Infinity } }}
        className="grid size-14 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200"
      >
        <Sparkles size={25} />
      </motion.div>
      <p className="mt-5 font-semibold text-slate-800">{label}</p>
      <p className="mt-1 text-sm text-slate-500">BriefReady AI is organizing the details.</p>
    </div>
  );
}
