import ollama from "ollama";
//11434 ---> llAmA
const enviarReporte = (mensaje) => {
   "Mensaje enviado al equipo de soporte técnico"
    
} 

export async function preguntarOllama(prompt) {
    try{
        const {message} = await ollama.chat({
            model: "llama3.2:1b",
            messages: [
                {role: "user", content: prompt}
            ]
        })
        return message.content
    }catch(mensaje){
        enviarReporte(mensaje)
        return "Vuelve a intentarlo más tarde"
    }
}

const resultado = await preguntarOllama("¿Me puedes decir cuanto es 2 + 2?")
console.log(resultado);
