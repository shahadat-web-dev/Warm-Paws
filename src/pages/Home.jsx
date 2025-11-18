
import Cards from '../components/Cards';
import MeetOurVets from '../components/MeetOurVets ';
import Slider from '../components/Slider';
import WinterCareTips from '../components/WinterCareTips';
const Home = () => {
  return (
    <div className='pt-10'>
      <Slider></Slider>
      <Cards></Cards>
      <WinterCareTips></WinterCareTips>
      <MeetOurVets></MeetOurVets>
    </div>
  );
};

export default Home;