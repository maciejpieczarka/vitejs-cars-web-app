interface AuthSubmitButtonProps {
  isSubmitting: boolean;
  label: string;
  loadingLabel: string;
}

/**
 * Primary submit button for authentication forms, preserving clickable state
 * for validation and disabling only while an async submission is in flight.
 */
const AuthSubmitButton = ({
  isSubmitting,
  label,
  loadingLabel
}: AuthSubmitButtonProps) => {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="w-full min-h-12 rounded-xl bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 text-gray-950 font-bold text-base px-5 py-3 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {isSubmitting && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-gray-950 border-r-transparent"
          aria-hidden="true"
        />
      )}
      {isSubmitting ? loadingLabel : label}
    </button>
  );
};

export default AuthSubmitButton;
