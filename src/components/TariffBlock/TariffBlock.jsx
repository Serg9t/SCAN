import { useState } from "react";
import TariffCard from "./TariffCard/TariffCard";
import { tariffData } from "../../data";
import "./TariffBlock.css";


const TariffBlock = () => {

    const [selectTariff, setSelectTariff] = useState('beginner');

    return (
        <div className="tariffs-block">
            <h2>Наши тарифы</h2>
            <div className="tariffs-cards">
                {
                    tariffData.map((item, index) => {
                        return <TariffCard
                                   key={index}
                                   title={item.title}
                                   description={item.description}
                                   icon={item.icon}
                                   color={item.color}
                                   activeColor={item.activeColor}
                                   tariff={item.tariff}
                                   textColor={item.textColor}
                                   discountPrice={item.discountPrice}
                                   fullPrice={item.fullPrice} 
                                   creditPrice={item.creditPrice}
                                   options={item.options}
                                   isActive={selectTariff === item.tariff}
                                   setSelectTariff={setSelectTariff}
                               />
                    })
                }

            </div>
        </div>
    )
}

export default TariffBlock;