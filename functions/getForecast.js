const base_url = 'https://api.openweathermap.org/data/2.5/forecast?'
const api_key = '7e49ee486bcc344834f675ff5f5b09fe'


export const getForecast = async (city) =>{
    try {
        const response = await fetch(`${base_url}q=${city}&units=metric&appid=${api_key}`)
        if(!response.ok){
            throw new Error(`Error ${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        const today = `${data.list[0].dt_txt}`.toString().split(" ")[0]

        const todaysHightlight = data.list.filter((dt) =>{
            return `${dt.dt_txt}`.split(" ")[0] === today
        })


        return todaysHightlight;
    } catch (error) {
        return error.message
    }
}


