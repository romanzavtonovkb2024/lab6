const fastify = require("fastify")({ logger: true });
const { Resend } = require("resend");
const path = require("path");


const resend = new Resend("re_5WZyvcMk_9Zkk68tMrFQW8Y7nFb8f8NAS");


fastify.register(require("@fastify/cors"));
fastify.register(require("@fastify/formbody"));


fastify.register(require("@fastify/static"), {
    root: path.join(__dirname, "public"),
});


fastify.get("/", (req, reply) => {
    reply.sendFile("index.html");
});


fastify.post("/api/contact", async (request, reply) => {
    const { name, email, subject, message } = request.body;

    if (!name || !email || !message) {
        return reply.code(400).send({ error: "Заповни всі поля" });
    }

    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "zavtonovr@gmail.com",
            subject: subject || "Повідомлення",
            text: `Ім'я: ${name}\nEmail: ${email}\n\n${message}`,
        });

        return reply.send({ success: true });

    } catch (err) {
        console.error("EMAIL ERROR:", err);
        return reply.code(500).send({ error: "Помилка відправки" });
    }
});


fastify.listen({ port: 3000 }, (err) => {
    if (err) throw err;
    console.log("http://localhost:3000");
});