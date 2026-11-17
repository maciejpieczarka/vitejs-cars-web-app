import React from 'react';
import { useNavigate } from 'react-router';
import { deleteCar } from '../services/carService';
import { FaRegStar, FaStar } from 'react-icons/fa';
import { useCarUiStore } from '../store/useCarUiStore';
import { useAuthStore } from '../store/useAuthStore';

type CarProps = {
  id: string;
  brand: string;
  model: string;
  userId: string | null;
  isFavorite: boolean;
};

const CarCard = ({ id, brand, model, userId, isFavorite }: CarProps) => {
  const user = useAuthStore(state => state.user);
  const isAdmin = user?.roles.includes('Admin') ?? false;
  const removeFavorite = useCarUiStore(state => state.removeFavorite);
  const navigate = useNavigate();
  const toggleFavorite = useCarUiStore(state => state.toggleFavorite);

  const handleDelete = (carBrand: string, carModel: string, carId: string) => {
    if (userId == null || !isAdmin) return;
    if (
      window.confirm(
        `Czy na pewno chcesz usunac pojazd ${carBrand} ${carModel}?`
      )
    ) {
      deleteCar(carId);
      removeFavorite(userId, carId);
    }
  };

  return (
    <div className="w-full bg-gray-700 p-5 flex rounded-lg  items-center justify-between shadow-lg">
      <div>
        <h2 className="text-3xl">{brand}</h2>
        <h3 className="text-lg">{model}</h3>
      </div>

      <div className="inline-flex gap-4 ">
        <button
          onClick={() => navigate(`/cars/${id}`)}
          data-width="full"
          className="bg-gray-100 hover:bg-gray-300 text-gray-950 font-semibold py-2 px-4 rounded"
        >
          Szczegóły
        </button>
        <button
          onClick={() => navigate(`/cars/${id}/edit`)}
          data-width="full"
          className="bg-gray-100 hover:bg-gray-300 text-gray-950 font-semibold py-2 px-4 rounded"
        >
          Edytuj
        </button>
        {isAdmin && (
          <button
            onClick={() => handleDelete(brand, model, id)}
            data-width="full"
            className="bg-red-400 hover:bg-red-500 text-gray-950 font-semibold py-2 px-4 rounded"
          >
            Usuń
          </button>
        )}

        <button
          onClick={() => {
            if (userId) {
              toggleFavorite(userId, id);
            }
          }}
          type="button"
        >
          {isFavorite ? <FaStar /> : <FaRegStar />}
        </button>
      </div>
    </div>
  );
};

export default CarCard;
