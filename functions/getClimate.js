const base_url = 'https://api.openweathermap.org/data/2.5/weather?'
const api_key = '7e49ee486bcc344834f675ff5f5b09fe'


export const getClimate = async (city) =>{
    try {
        const response = await fetch(`${base_url}q=${city}&units=metric&appid=${api_key}`)
        if(!response.ok){
            throw new Error(`Error ${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        return data;
    } catch (error) {
        return error.message
    }
}



