const base_url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const apikey = "AIzaSyAqXwQXabjweSNhr9VoVWd_Xvq87xb-O1Q";

export const getAdvice = async (temp, windspeed, description) => {
  try {


    const prompt = `An area where climate temperature is ${temp} in degree celcius. The description is ${description} and the windspeed is ${windspeed} in km/hr. You as an weather advisor suggest user what kind of clothes he/she should wear and dos or don't. Do not use any special keywords or symbols. Give suggestion in between 10-12 words.`

    const response = await fetch(`${base_url}?key=${apikey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }),
    });

    if(!response.ok){
        throw new Error(response.statusText)
    }

    const data = await response.json()
    const advice = data.candidates[0].content.parts[0].text
    return advice

  } catch (error) {
    return error.message
  }
};

