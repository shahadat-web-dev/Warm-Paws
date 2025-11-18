import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import CardsDetailsCard from '../components/CardsDetailsCard';
import { useLoaderData, useParams } from 'react-router';
import Footer from '../components/Footer';

const CardDetails = () => {
  const data = useLoaderData();
  // console.log(data);
  
  const { serviceId } = useParams();
  // console.log(serviceId);
  
  const [cards, setCards] = useState({})
  // console.log(data, serviceId, cards);
  useEffect(() => {
    const cardsDetails = data.find((singleCard) => singleCard.serviceId == serviceId);
    setCards(cardsDetails)
  }, [data, serviceId])
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <div className='bg-[#FFFDF0] min-h-screen'>
        <main className='container mx-auto px-4'>
          <h2 className='font-bold mb-5 text-2xl pt-10 text-white'>Cards Details</h2>
          <CardsDetailsCard cards={cards}></CardsDetailsCard>
        </main>
      </div>
      <Footer/>

    </div>
  );
};

export default CardDetails;