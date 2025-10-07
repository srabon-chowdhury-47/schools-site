import '../../App.css'
import ClassesShowcase from './ClassesShowcase.jsx';
import HeroSection from '../../components/HeroSection.jsx';

import CollegeOverview from './CollegeOverview.jsx';
const Home = () => {

  return (
    <div>
      
     {/* <HeroSection /> */}
     <CollegeOverview/>
      <ClassesShowcase limit={6} showSearch={true} />
      </div>
  );
};

export default Home;


