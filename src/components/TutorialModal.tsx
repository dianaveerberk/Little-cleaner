interface TutorialModalProps {
  title: string;
  tutorial: string;
  onClose: () => void;
}

export function TutorialModal({ title, tutorial, onClose }: TutorialModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4">{title} Tutorial</h2>
        <pre className="text-zinc-700 mb-6 whitespace-pre-wrap font-sans">{tutorial}</pre>
        <button
          onClick={onClose}
          className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}
