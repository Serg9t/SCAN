import { useRef } from 'react';
import './Carousel.css';

import why_us_large_picture from "../../assets/why_us_large_picture.svg";
import arrow_right from "../../assets/arrow_right.svg";
import CarouselCard from './CarouselCard/CarouselCard';
import { carouselData } from '../../data';

const Carousel = () => {
    const carouselRef = useRef(null);

    const handleLeftArrowClick = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollLeft -= window.innerWidth / 3;
        }
    };

    const handleRightArrowclick = () => {
        if (carouselRef.current) {

            carouselRef.current.scrollLeft += window.innerWidth / 3;
        }
    };

    return (

        <div className="carousel__block">
            <h2>Почему именно мы</h2>
            <div className="carousel__block-container">
                <div className="carousel-arrow left-arrow" onClick={handleLeftArrowClick}>
                    <img src={arrow_right} alt="arrow" role="button" />
                </div>
                <div className="carousel__block-track" ref={carouselRef}>
                    {
                        carouselData.map((item) => {
                            return <CarouselCard key={item.id} icon={item.icon} description={item.description} alt={item.alt} />
                        })
                    }
                </div>
                <div className="carousel-arrow right-arrow" onClick={handleRightArrowclick}>
                    <img src={arrow_right} alt="arrow" role="button" />
                </div>

            </div>
            <div className="carousel__block-image">
                <img className="large-image" src={why_us_large_picture} alt="Why us Scan image" />
            </div>

        </div>
    )
}

export default Carousel;

