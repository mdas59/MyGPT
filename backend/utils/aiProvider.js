import "dotenv/config";
import Groq from "groq-sdk";

//////// WITH OPEN AI API FOR SINGLE TURN ASSISTANT BEHAVIOUR

// const getOpenAIAPIResponse = async(message) => {

//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPEN_AI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-5.4-mini",
//             messages: [{
//                 role: "user",
//                 content: message
//             }]
//         })
//     };

//     try {
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         //sorting the reply
//         return data.choices[0].message.content;
//     } catch(err) {
//         console.log(err);
//     }
// }

// export default getOpenAIAPIResponse;

/////////// WITH GROQ FOR MULTI TURN ASSISTANT BEHAVIOUR

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const getAIAPIResponse = async (messages) => {
  try {
    console.log(JSON.stringify(messages, null, 2));
    const response = await groq.chat.completions.create({
      // messages: [
      //     {
      //         role: "user",
      //         content: message,
      //     },
      // ],
      messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
    });

    console.log(response);
    //sorting the reply
    const data = response?.choices[0]?.message?.content;

    // assitant reply validation
    if (!data?.trim()) {
      throw new Error("Empty AI response");
    }

    return data;
  } catch (err) {
    console.log("GROQ ERROR:", err);
    return null;
  }
};

export default getAIAPIResponse;
