

export const login = async (username, password) => {
    try {
        const response = await fetch('https://gateway.scan-interfax.ru/api/v1/account/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({
                login: username,
                password: password,
            }),
        });

        return response

    } catch (error) {
        console.log(error)
    }
}

export const getCompanyCount = async (token) => {
    try {
        const response = await fetch('https://gateway.scan-interfax.ru/api/v1/account/info', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        return response

    } catch (error) {
        console.log(error)
    }
}

export const fetchHistograms = async (token, searchParams) => {
    try {
        const response = await fetch('https://gateway.scan-interfax.ru/api/v1/objectsearch/histograms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(searchParams),
            credentials: 'omit',
        });

        return response

    } catch (error) {
        console.log(error);
    }
}

export const fetchOjbectSearch = async (token, searchParams) => {
    try {
        const response = await fetch('https://gateway.scan-interfax.ru/api/v1/objectsearch', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(searchParams),
            credentials: 'omit',
        });

        return response;

    } catch (error) {
        console.log(error);
    }
}

export const fetchDocuments = async (token, publicationIds) => {
    try {
        const response = await fetch('https://gateway.scan-interfax.ru/api/v1/documents', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ ids: publicationIds }),
            credentials: 'omit',

        });

        return response

    } catch (error) {
        console.log(error);
    }
}