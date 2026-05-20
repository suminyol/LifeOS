import { Slider } from "@/components/ui/slider";

type GoalCardProps = {
  title: string;
  progress: number;
  category:string;
  onDelete: () => void;
  onProgressChange: (value: number) => void;
};

export default function GoalCard({
  title,
  progress,
  category,
  onDelete,
  onProgressChange,
}: GoalCardProps) {
    const progressColor =
  progress <= 30?"bg-gradient-to-r from-zinc-500 to-zinc-300":progress <= 70?"bg-gradient-to-r from-blue-500 to-violet-500":"bg-gradient-to-r from-cyan-400 to-blue-500";
  return (
   <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 hover:border-zinc-700 transition-all duration-300 hover:-translate-y-0.2">
  <div>
    <div>
      <h2 className="text-white text-2xl font-semibold tracking-tight">
        {title}
      </h2>

      <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20 border border-zinc-700 text-xs text-zinc-300">
        {category}
      </div>
    </div>
  </div>

 <div className="mt-6">
    <Slider
        value={[progress]}
        max={100}
        step={10}
        onValueChange={(value) =>
        onProgressChange(value[0])
        }
        className="cursor-pointer"
    />
    </div>

  <div className="flex items-center justify-between mt-5">
  <p className="text-xs text-zinc-400">
    {progress}% Complete
  </p>

  <button
    onClick={onDelete}
    className="text-sm text-zinc-500 hover:text-red-400 transition"
  >
    Delete
  </button>
</div>
  </div>
  );
}