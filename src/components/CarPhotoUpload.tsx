import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useRef,
  useState,
  type ChangeEvent,
  type SyntheticEvent
} from 'react';
import { FaExclamationCircle, FaUpload } from 'react-icons/fa';
import { queryKeys } from '../queries/queryKeys';
import { uploadCarPhoto } from '../services/carService';

interface Props {
  carId: string;
}

/**
 * Photo upload form using FormData and TanStack Query mutation,
 * invalidating the car detail query upon success.
 */
export default function CarPhotoUpload({ carId }: Props) {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const uploadMutation = useMutation({
    mutationFn: (selectedFile: File) => uploadCarPhoto(carId, selectedFile),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.car(carId)
      });

      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  });

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      return;
    }

    uploadMutation.mutate(file);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 text-slate-900 space-y-4"
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900">Dodaj zdjęcie</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Obsługiwane formaty: JPG, PNG, WebP.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <input
          ref={fileInputRef}
          type="file"
          aria-label="Wybierz plik zdjęcia samochodu"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="block w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-slate-800 cursor-pointer"
        />

        <button
          type="submit"
          disabled={!file || uploadMutation.isPending}
          className="min-h-11 shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 text-gray-950 font-bold text-sm px-5 py-2.5 shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <FaUpload className="h-3.5 w-3.5" aria-hidden="true" />
          {uploadMutation.isPending ? 'Wysyłanie...' : 'Wyślij zdjęcie'}
        </button>
      </div>

      {uploadMutation.isError && (
        <div
          role="alert"
          className="flex items-center gap-2 text-sm font-medium text-rose-700"
        >
          <FaExclamationCircle className="shrink-0" aria-hidden="true" />
          <span>Nie udało się wysłać zdjęcia.</span>
        </div>
      )}
    </form>
  );
}
