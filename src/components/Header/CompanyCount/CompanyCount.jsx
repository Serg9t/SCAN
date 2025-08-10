import React, { useState, useEffect } from 'react';
import './CompanyCount.css';
import loading_icon from '../../../assets/loading_icon.svg';
import { getCompanyCount } from '../../../api/api';

const CompanyCount = () => {
    const [usedCompanyCount, setUsedCompanyCount] = useState(0);
    const [companyLimit, setCompanyLimit] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchCompanyInfo = async () => {
            setIsLoading(true);

            try {
                const token = localStorage.getItem('accessToken')
                const response = await getCompanyCount(token)

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                setUsedCompanyCount(data.eventFiltersInfo.usedCompanyCount);
                setCompanyLimit(data.eventFiltersInfo.companyLimit);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCompanyInfo();
        
         const intervalId = setInterval(fetchCompanyInfo, 60000);

         return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="company-count">
            {isLoading ? (
                <img src={loading_icon} alt="Loading" className="loading-icon" />
            ) : (
                <div className="company-count__data">
                    <div className="action-item">Использовано компаний</div>
                    <div className="number-item used-companies-number">{usedCompanyCount}</div>
                    <div className="action-item">Лимит по компаниям</div>
                    <div className="number-item limit-companies-number">{companyLimit}</div>
                </div>
            )}
        </div>
    );
};

export default CompanyCount;
