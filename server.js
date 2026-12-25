import express from "express";
import OpenAI from "openai";

const app = express();
const PORT = process.env.PORT || 3000;

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json({ limit: "10kb" }));
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({ online: true, name: "DV AI" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" ||
        !message.trim() ||
        message.length > 2000) {
      return res.status(400).json({
        error: "Mensagem inválida."
      });
    }

    const response = await ai.responses.create({
      model: "gpt-6.3-astra",
      instructions: `
        Você é a DV AI, assistente especializada em
        design esportivo da DV Sports.

        Você ajuda com:
        - Artes de futebol
        - Contratações
        - Escalações
        - Resultados
        - Escudos e uniformes
        - Identidade visual esportiva

        Fale português brasileiro.
        Seja criativa, educada e profissional.
        Dê respostas claras e úteis.
      `,
      input: message.trim()
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("Erro na DV AI:", error.message);

    res.status(500).json({
      error: "Não consegui responder agora. Tente novamente."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("DV AI funcionando na porta " + PORT);
});

