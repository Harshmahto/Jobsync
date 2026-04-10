export const fetchGoogleProfile = async (accessToken) => {
    try {
        const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            }
        });

        // Handle HTTP errors (4xx, 5xx)
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({})); // Try to get error details from Google
            throw new Error(`Google API Error: ${response.status} - ${errorData.error_description || response.statusText}`);
        }

        return await response.json();

    } catch (error) {
        // Handle Network errors or the errors thrown above
        console.error("fetchGoogleProfile failed:", error.message);
        throw error; // Re-throw so the UI/caller knows something went wrong
    }
};