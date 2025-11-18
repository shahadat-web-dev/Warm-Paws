import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CardsDetailsCard = ({ cards }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!cards) return <p>Loading...</p>;

  const handleBook = () => {
    if (!name || !email) {
      toast.error("Please fill in all fields!");
      return;
    }

    toast.success("Booked successfully!");
    // Clear form fields
    setName('');
    setEmail('');
  };

  return (
    <div className='items-center flex flex-col'>
      <div className="flex flex-col pb-10 ">
        <div className="md:max-w-5xl w-full bg-[#504B38] p-5 text-white shadow-xl rounded-xl overflow-hidden flex flex-col md:flex-row transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          {/* Left Image */}
          <div className="md:w-1/3">
            <img
              src={cards.image}
              alt={cards.serviceName}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* Right Text */}
          <div className="md:w-2/3 p-8 flex flex-col justify-between">
            <h2 className="text-3xl font-bold mb-4">{cards.serviceName}</h2>
            <p className="mb-2">
              <span className="font-semibold">Provider:</span> {cards.providerName} ({cards.providerEmail})
            </p>
            <p className="mb-2">
              <span className="font-semibold">Category:</span> {cards.category}
            </p>
            <p className="mb-2">
              <span className="font-semibold">Price:</span> ${cards.price}
            </p>
            <p className="mb-2">
              <span className="font-semibold">Rating:</span> {cards.rating} ⭐
            </p>
            <p className="mb-4">
              <span className="font-semibold">Slots Available:</span> {cards.slotsAvailable}
            </p>
            <p>{cards.description}</p>
          </div>
        </div>
      </div>

      {/* Book Now Form */}
      <div className="card md:mb-10 mb-12 bg-[#504B38] w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <fieldset className="fieldset">
            <label className="label text-white">Name</label>
            <input
              type="text"
              className="input"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label className="label text-white">Email</label>
            <input
              type="email"
              className="input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleBook} className="btn btn-neutral mt-4">
              Book Now
            </button>
          </fieldset>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default CardsDetailsCard;
