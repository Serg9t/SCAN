import React from 'react';
import './TariffCard.css';
import tariffs_green_checkbox_icon from "../../../assets/tariffs_green_checkbox_icon.svg";
import { useAuth } from '../../../context/AuthContext';

const TariffCard = ({
    title,
    description,
    icon,
    color,
    activeColor,
    tariff,
    textColor,
    discountPrice,
    fullPrice,
    creditPrice,
    options,
    isActive,
    setSelectTariff
}) => {
    const { isAuthorized } = useAuth()



    const handleSelectTariff = () => {
        setSelectTariff(tariff)
        console.log(isActive)
    }
    return (
        <div className={`tariff-card ${isActive && isAuthorized ? activeColor : ''}`} onClick={handleSelectTariff}>

            <div className={`tariff-colored-block ${color}`}>
                <div className="tariff-name-block">
                    <h3 style={{ color: `var(--scan-${textColor})` }}>{title}</h3>
                    <p style={{ color: `var(--scan-${textColor})` }} >{description}</p>
                </div>
                <div className="tarif-icon-block">
                    <img className="tariff-icon" src={icon} alt={`${title} icon`} />
                </div>
            </div>

            <div className="your-tariff-block">
                {isActive && isAuthorized && (
                    <div className="your-tariff-badge">Текущий тариф</div>
                )}
            </div>

            <div className="tariff-card-text-block">
                <div className="tariff-price-block">
                    <div className="tariff-prices">
                        <h3>{discountPrice}</h3>
                        <p className="last-price-tag">{fullPrice}</p>
                    </div>
                </div>
                <p className="installment-text">{creditPrice}</p>
            </div>


            <div className="tariff-to-include">
                <p className="card-text-20px">В тариф входит:</p>
                {options.map((option, index) => (
                    <div key={index} className="tariff-to-include-lines">
                        <img className="green-checkbox" src={tariffs_green_checkbox_icon} alt="checkbox" />
                        <p className="card-text">{option}</p>
                    </div>
                ))}
                <div className='tariff-button-div'>
                    {isActive && isAuthorized
                        ? <button className="button-tariffs grey center" id="requestDataButton">Перейти в личный кабинет</button>
                        : <button className="button-tariffs center" id="requestDataButton">Подробнее</button>
                    }
                </div>
            </div>
        </div>
    );
};

export default TariffCard;