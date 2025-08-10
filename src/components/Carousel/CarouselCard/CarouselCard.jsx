import './CarouselCard.css'

const CarouselCard = ({icon, description, alt}) => {
    return (
    <div className="carousel__card">
        <img className="carousel__card-icon" src={icon} alt={alt} />
        <p>{description}</p>
    </div>
    )
}

export default CarouselCard