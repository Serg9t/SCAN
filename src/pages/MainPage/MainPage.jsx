import React from 'react';
import './MainPage.css';
import Banner from "../../components/Banner/Banner";
import Carousel from '../../components/Carousel/Carousel';
import TariffBlock from '../../components/TariffBlock/TariffBlock';


const Main = () => {
  return (
    <div className="main-content">
        <Banner />
        <Carousel />
        <TariffBlock />
    </div>
  )
}

export default Main