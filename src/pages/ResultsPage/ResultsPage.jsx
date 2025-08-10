import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';

import './ResultsPage.css';
import GeneralSummaryTable from '../../components/ResultsBlock/GeneralSummaryTable/GeneralSummaryTable';
import ArticleCards from '../../components/ResultsBlock/ArticleCards/ArticleCards'
import search_results_large_picture from '../../assets/search_results_large_picture.svg';
import { fetchDocuments, fetchHistograms, fetchOjbectSearch } from '../../api/api';

const ResultsPage = () => {
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(true);
    const [searchData, setSearchData] = useState(null);
    const [documentsData, setDocumentsData] = useState(null);
    const [isError, setIsError] = useState(false);

    const { isAuthorized } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthorized) {
            navigate('/auth');
        }
    }, [isAuthorized, navigate]);

    useEffect(() => {
        const fetchSearchResults = async () => {
            const searchParams = location.state?.searchParams;
            if (!searchParams) {
                console.error('Search parameters are missing.');
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setIsError(false);

            try {
                const histogramResponse = await fetchHistograms(localStorage.getItem('accessToken'), searchParams);

                if (!histogramResponse.ok) {
                    throw new Error(`HTTP error! status: ${histogramResponse.status}`);
                }

                const histogramData = await histogramResponse.json();

                const publicationIdsResponse = await fetchOjbectSearch(localStorage.getItem('accessToken'), searchParams);

                if (!publicationIdsResponse.ok) {
                    throw new Error(`HTTP error! status: ${publicationIdsResponse.status}`);
                }

                const publicationIdsData = await publicationIdsResponse.json();
                const publicationIds = publicationIdsData.items.map(item => item.encodedId);

                const documentsResponse = await fetchDocuments(localStorage.getItem('accessToken'), publicationIds);

                if (!documentsResponse.ok) {
                    throw new Error(`HTTP error! status: ${documentsResponse.status}`);
                }

                const documentsData = await documentsResponse.json();
                setSearchData(histogramData);
                setDocumentsData(documentsData);
            } catch (error) {
                console.error(error.message);
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSearchResults();

    }, [JSON.stringify(location.state?.searchParams)]);


    return (
        <div className="search-results-content">
            {isLoading && (
                <>
                    <div className="search-results-title-block">
                        <div className="search-results-title-text">
                            <h1 className="h1-search-results-page">Ищем. Скоро будут результаты</h1>
                            <p className="p-search-results-page-title-block">Поиск может занять некоторое время, просим сохранять терпение.</p>
                        </div>
                        <img className="search-results-large-picture" src={search_results_large_picture} alt="Search results picture" />
                    </div>
                    <GeneralSummaryTable searchData={searchData} isLoading={isLoading} setIsLoading={setIsLoading} />
                </>
            )}

            {!isLoading && isError && (
                <>
                    <GeneralSummaryTable searchData={searchData} isLoading={isLoading} setIsLoading={setIsLoading} isError={isError} />
                </>
            )}

            {!isLoading && !isError && (
                <>
                    <GeneralSummaryTable searchData={searchData} isLoading={isLoading} setIsLoading={setIsLoading} isError={isError} />
                    <ArticleCards documentsData={documentsData} />
                </>
            )}
        </div>
    );
}

export default ResultsPage;