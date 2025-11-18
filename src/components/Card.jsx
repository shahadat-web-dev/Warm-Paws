import React, { useContext } from 'react';
import { FaStar } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Card = ({ cards }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleViewDetails = (serviceId) => {
    if (user) {
      
      navigate(`/card-details/${serviceId}`);
    } else {
      
      navigate('/auth/login');
    }
  };

  return (
    <>
      <div>
        <h2 className='pt-10 text-2xl font-bold text-white'>
          Available Services ({cards.length})
        </h2>

        <div className='grid md:grid-cols-3 gap-4 py-8'>
          {cards.map((card) => (
            <div
              key={card.serviceId}
              className="p-4 max-w-lg text-white bg-[#504B38] border border-indigo-300 rounded-2xl flex flex-col items-center"
            >
              <img className='rounded-2xl' src={card.image} alt={card.serviceName} />
              <div className="mt-8 w-full">
                <h4 className="font-bold text-xl">{card.serviceName}</h4>

                <div className='flex items-center justify-between py-2'>
                  <p className='text-amber-600 text-lg font-bold'>${card.price}</p>
                  <div className='flex items-center gap-1'>
                    <FaStar size={12} color='yellow' />
                    <FaStar size={12} color='yellow' />
                    <FaStar size={12} color='yellow' />
                    <span className='text-yellow-200 font-bold'>{card.rating}</span>
                  </div>
                </div>

                <p className="mt-2 text-white/80 font-semibold">{card.description}</p>

                <div className="mt-5">
                  <button
                    onClick={() => handleViewDetails(card.serviceId)}
                    type="button"
                    className="cursor-pointer rounded-md border border-transparent bg-gray-800 px-3 py-2 text-sm font-medium leading-4 text-white shadow-sm hover:bg-gray-700 transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Card;
