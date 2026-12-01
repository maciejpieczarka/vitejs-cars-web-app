import axios from 'axios';
import type { Car } from '../models/Car';

import { apiClient } from '../api/apiClient';
import type { CarPhoto } from '../models/CarPhoto';
import type { CarFormValues } from '../models/CarFormValues';
import type { Feature } from '../models/Feature';

function createServiceError(err: unknown, message: string): Error {
  if (axios.isAxiosError(err)) {
    if (err.response) {
      return new Error(`${message} Status HTTP: ${err.response.status}.`, {
        cause: err
      });
    }

    if (err.request) {
      return new Error(`${message} Brak odpowiedzi z serwera.`, { cause: err });
    }

    return new Error(`${message}, ${err.message}`, { cause: err });
  }

  return new Error(message, { cause: err });
}

export async function getCars(signal?: AbortSignal): Promise<Car[]> {
  try {
    const response = await apiClient.get<Car[]>('/cars', { signal });
    return response.data;
  } catch (err) {
    if (axios.isCancel(err)) {
      throw err;
    }

    throw createServiceError(err, 'nie udalo sie pobrać samochodów');
  }
}

export async function getFeatures(signal?: AbortSignal): Promise<Feature[]> {
  try {
    const response = await apiClient.get<Feature[]>('/features', {
      signal
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      throw error;
    }
    throw createServiceError(error, 'Nie udało się pobrać wyposażenia.');
  }
}

export async function getCarById(
  id: string,
  signal?: AbortSignal
): Promise<Car> {
  try {
    const response = await apiClient<Car>(`/cars/${id}`, { signal });

    return response.data;
  } catch (err) {
    if (axios.isCancel(err)) {
      throw err;
    }

    throw createServiceError(err, 'Nie udalo sie pobrac samochodu');
  }
}

export async function createCar(values: CarFormValues): Promise<Car> {
  try {
    const { featureIds, ...carData } = values;
    const response = await apiClient.post<Car>('/cars', carData);
    const createdCar = response.data;

    await updateCarFeatures(createdCar.id, featureIds);

    return await getCarById(createdCar.id);
  } catch (error) {
    throw createServiceError(error, 'Nie udało się utworzyć samochodu.');
  }
}

export async function updateCar(
  id: string,
  values: CarFormValues
): Promise<void> {
  try {
    const { featureIds, ...carData } = values;
    // Aktualizacja podstawowych danych auta.
    await apiClient.put(`/cars/${id}`, carData);
    // Aktualizacja relacji Car <-> Feature.
    await updateCarFeatures(id, featureIds);
  } catch (error) {
    throw createServiceError(error, 'Nie udało się zaktualizować samochodu.');
  }
}

export async function deleteCar(id: string): Promise<void> {
  try {
    await apiClient.delete(`/cars/${id}`);
  } catch (err) {
    throw createServiceError(err, 'Nie udalo sie usunac samochodu');
  }
}

export async function updateCarFeatures(
  carId: string,
  featureIds: string[]
): Promise<void> {
  try {
    await apiClient.put(`/cars/${carId}/features`, {
      featureIds
    });
  } catch (error) {
    throw createServiceError(error, 'Nie udało się zaktualizować wyposażenia.');
  }
}

export async function uploadCarPhoto(
  carId: string,
  file: File
): Promise<CarPhoto> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<CarPhoto>(
      `/cars/${carId}/photos`,
      formData
    );
    return response.data;
  } catch (error) {
    throw createServiceError(error, 'Nie udało się wysłać zdjęcia.');
  }
}

export async function deleteCarPhoto(
  carId: string,
  photoId: string
): Promise<void> {
  try {
    await apiClient.delete(`/cars/${carId}/photos/${photoId}`);
  } catch (error) {
    throw createServiceError(error, 'Nie udało się usunąć zdjęcia.');
  }
}
