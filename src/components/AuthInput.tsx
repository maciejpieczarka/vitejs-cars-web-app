import {
  useState,
  type ChangeEvent,
  type FocusEvent,
  type HTMLInputAutoCompleteAttribute,
  type HTMLAttributes,
  type InvalidEvent
} from 'react';
import { FaExclamationCircle, FaEye, FaEyeSlash } from 'react-icons/fa';

interface AuthInputProps {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'password';
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  autoComplete: HTMLInputAutoCompleteAttribute;
  placeholder?: string;
  hint?: string;
  validationMessage?: string;
  required?: boolean;
  minLength?: number;
  enterKeyHint?: HTMLAttributes<HTMLInputElement>['enterKeyHint'];
  autoCorrect?: 'on' | 'off';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  spellCheck?: boolean;
}

/**
 * Accessible auth form input with format hints placed above the control,
 * post-interaction validation feedback, and an optional password visibility toggle.
 */
const AuthInput = ({
  id,
  name,
  label,
  type,
  value,
  onChange,
  autoComplete,
  placeholder,
  hint,
  validationMessage,
  required = false,
  minLength,
  enterKeyHint,
  autoCorrect,
  autoCapitalize,
  spellCheck
}: AuthInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showError, setShowError] = useState(false);
  const [nativeError, setNativeError] = useState('');

  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const toggleWarningId = isPassword ? `${id}-toggle-warning` : undefined;

  const describedByIds = [hintId, showError ? errorId : undefined]
    .filter(Boolean)
    .join(' ');

  const syncValidity = (input: HTMLInputElement, revealIfInvalid: boolean) => {
    const isValid = input.validity.valid;
    if (isValid) {
      setShowError(false);
      setNativeError('');
    } else if (revealIfInvalid) {
      setShowError(true);
      setNativeError(validationMessage ?? input.validationMessage);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setHasInteracted(true);
    onChange(event);
    // Only clear existing errors while typing; never introduce new errors mid-keystroke.
    if (showError && event.currentTarget.validity.valid) {
      setShowError(false);
      setNativeError('');
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    if (hasInteracted) {
      syncValidity(event.currentTarget, true);
    }
  };

  const handleInvalid = (event: InvalidEvent<HTMLInputElement>) => {
    setHasInteracted(true);
    syncValidity(event.currentTarget, true);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700"
      >
        {label}
        {required && (
          <span className="text-rose-500 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {hint && (
        <span id={hintId} className="mb-1.5 text-xs text-slate-500">
          {hint}
        </span>
      )}

      <div className="relative">
        <input
          id={id}
          name={name}
          type={resolvedType}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          onInvalid={handleInvalid}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          minLength={minLength}
          enterKeyHint={enterKeyHint}
          autoCorrect={autoCorrect}
          autoCapitalize={autoCapitalize}
          spellCheck={spellCheck}
          aria-invalid={showError ? 'true' : 'false'}
          aria-describedby={describedByIds || undefined}
          className={`w-full min-h-12 rounded-xl border border-slate-300 bg-white py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 shadow-sm transition-colors hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 focus-visible:border-slate-900 user-invalid:border-rose-600 user-invalid:bg-rose-50/70 aria-[invalid=true]:border-rose-600 aria-[invalid=true]:bg-rose-50/70 user-valid:border-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
            isPassword ? 'pl-4 pr-12' : 'px-4'
          }`}
        />

        {isPassword && (
          <>
            <button
              type="button"
              onClick={togglePasswordVisibility}
              aria-pressed={showPassword}
              aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
              aria-describedby={toggleWarningId}
              className="absolute right-1 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900"
            >
              {showPassword ? (
                <FaEyeSlash className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FaEye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <span id={toggleWarningId} className="sr-only">
              Uwaga: spowoduje to wyświetlenie hasła na ekranie.
            </span>
          </>
        )}
      </div>

      {showError && (
        <div
          id={errorId}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-rose-700"
        >
          <FaExclamationCircle
            className="h-3.5 w-3.5 shrink-0 text-rose-600"
            aria-hidden="true"
          />
          <span>
            <span className="sr-only">Błąd: </span>
            {nativeError}
          </span>
        </div>
      )}
    </div>
  );
};

export default AuthInput;
