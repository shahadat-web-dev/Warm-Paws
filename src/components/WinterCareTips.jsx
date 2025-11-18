import React from "react";
const WinterCareTips = () => {
  const tipsData = [
    {
      id: 1,
      title: "Keep Them Dry",
      description: "Don’t let your pet stay wet in cold weather. Always dry their fur after a walk or bath."
    },
    {
      id: 2,
      title: "Warm Bedding",
      description: "Give your pet a warm, soft, and clean blanket or bed to sleep comfortably at night."
    },
    {
      id: 3,
      title: "Protect Their Paws",
      description: "Keep paws clean and dry to prevent cracking or irritation from snow and ice."
    },
    {
      id: 4,
      title: "Healthy Food",
      description: "Provide nutritious food to help them maintain body heat and stay active in winter."
    },
    {
      id: 5,
      title: "Limit Outdoor Time",
      description: "Avoid keeping pets outside for too long during freezing weather."
    }
  ];

  return (
    <div className="pb-10">
    <section className="py-10 rounded-2xl bg-[#504B38]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          🐾 Winter Care Tips for Pets
        </h2>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {tipsData.map((tip) => (
            <div
              key={tip.id}
              className="bg-[#FFFDF0] shadow-md rounded-2xl p-6 border border-indigo-100 hover:shadow-lg hover:scale-105 transition-transform"
            >
              <h3 className="text-xl font-semibold text-[#187D80] mb-2">
                {tip.title}
              </h3>
              <p className="text-gray-700">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default WinterCareTips;
