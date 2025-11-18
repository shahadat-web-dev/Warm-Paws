
const vets = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Canine Specialist",
    experience: "10 years of experience",
    image: "https://i.ibb.co.com/C4Gn35s/images.jpg",
  },
  {
    id: 2,
    name: "Dr. Michael Lee",
    specialty: "Feline Expert",
    experience: "8 years of experience",
    image: "https://i.ibb.co.com/Lz1cyPWs/images-1.jpg",
  },
  {
    id: 3,
    name: "Dr. Ayesha Rahman",
    specialty: "Exotic Animals & Birds",
    experience: "6 years of experience",
    image: "https://i.ibb.co.com/G4q3ftmg/ayesha-rahman-md-jackson-heights-ny.webp",
  },
  {
    id: 4,
    name: "Dr. David Kim",
    specialty: "Surgery & Rehabilitation",
    experience: "12 years of experience",
    image: "https://i.ibb.co.com/8DBr1pnH/final-headshot-Dr-Kim-CEO-045-2-scaled-1170x936.jpg",
  },
];

const MeetOurVets = () => {
  return (
    <div className="pb-10">
      <section className="py-12 
        bg-[#504B38] rounded-2xl">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8  text-white">
            Meet Our Expert Vets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 px-5 lg:grid-cols-4 gap-8">
            {vets.map((vet) => (
              <div
                key={vet.id}
                className="bg-[#FFFDF0] shadow-lg rounded-2xl p-6  duration-300
                hover:shadow-lg hover:scale-105 transition-transform"
              >
                <img
                  src={vet.image}
                  alt={vet.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-4 bg-[#504B38] p-2"
                />
                <h3 className="text-xl font-semibold text-gray-700">
                  {vet.name}
                </h3>
                <p className="text-[#1A7D81] font-bold mt-1">{vet.specialty}</p>
                <p className="text-gray-500 mt-2">{vet.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MeetOurVets;
