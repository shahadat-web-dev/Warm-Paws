import { Suspense, use } from "react";
import Card from "./Card";

const cardPromise = fetch("/data.json")
  .then((res) => res.json());
const Cards = () => {
  const cards = use(cardPromise);
  // console.log(cards);

  return (
    <div>
      <Suspense fallback={<div><span className="loading loading-bars loading-xl"></span>
      </div>}>
        <Card cards={cards}></Card>
      </Suspense>
    </div>
  );
};

export default Cards;