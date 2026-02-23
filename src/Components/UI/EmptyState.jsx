import { Inbox } from "lucide-react";

export default function EmptyState({ title = "Nothing here yet", message }) {
  return (
    <div className="card p-16 text-center space-y-6">
      <div className="flex justify-center">
        <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
          <Inbox size={26} className="text-accent" strokeWidth={2.2} />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold tracking-tightPlus">{title}</h3>
        <p className="text-textMuted text-sm max-w-md mx-auto leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}
