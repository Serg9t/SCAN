import { useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';

import './Banner.css';
import about_picture from "../../assets/about_picture.svg"

const Banner = () => {
  const navigate = useNavigate();

  const { isAuthorized } = useAuth();

  const handleRequestDataClick = () => {
    if (isAuthorized) {
      navigate('/search');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="banner__block">
      <div className="banner__block-info">
        <h1 className="banner__block-title">Сервис по поиску<br />публикаций <br />о компании<br />по его ИНН</h1>
        <p className="banner__block-description">Комплексный анализ публикаций, получение данных в формате PDF на электронную почту.</p>
        {isAuthorized && <button 
          className="button" 
          id="requestDataButton" 
          onClick={handleRequestDataClick}>
          Запросить данные
          </button>
        }
      </div>
      <img className="banner__block-image" src={about_picture} alt="Banner image" />
    </div>
  )
}

export default Banner