// ===== ВСЕ ПІСЛЯ ЗАВАНТАЖЕННЯ СТОРІНКИ =====
document.addEventListener("DOMContentLoaded", () => {

    // 1️⃣ Зберігання інформації про систему
    const info = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

    const footer = document.querySelector("footer");
    const stored = JSON.parse(localStorage.getItem("systemInfo"));

    if (footer && stored) {
        footer.innerHTML += `
        <p>Браузер: ${stored.userAgent}</p>
        <p>Платформа: ${stored.platform}</p>
        <p>Мова: ${stored.language}</p>
        `;
    }

    // 2️⃣ Отримання коментарів
    fetch("https://jsonplaceholder.typicode.com/posts/6/comments")
        .then(response => response.json())
        .then(data => {
            const section = document.createElement("section");
            section.innerHTML = "<h2>Коментарі роботодавців</h2>";

            data.forEach(comment => {
                const block = document.createElement("div");
                block.style.marginBottom = "15px";
                block.style.padding = "10px";
                block.style.border = "1px solid #ccc";

                block.innerHTML = `
                    <strong>${comment.name}</strong>
                    <p>${comment.body}</p>
                `;

                section.appendChild(block);
            });

            document.querySelector("main").appendChild(section);
        });

    // 3️⃣ Модальне вікно (постав 2000 для тесту)
    setTimeout(() => {
    console.log("таймер спрацював");

    const modal = document.getElementById("modal");

    if (modal) {
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
    } else {
        console.log("modal НЕ знайдено");
    }

}, 10000);

    // 4️⃣ Форма
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(e.target);

            const data = {
                name: formData.get("name"),
                email: formData.get("email"),
                subject: formData.get("subject"),
                message: formData.get("message"),
            };

            try {
                const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                });

                const result = await res.json();

                if (result.success) {
                    alert("✅ Відправлено!");
                } else {
                    alert("❌ Помилка!");
                }
            } catch {
                alert("❌ Сервер не працює");
            }
        });
    }

});

// ===== ГЛОБАЛЬНІ ФУНКЦІЇ =====

// закрити модалку
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// тема
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// авто тема
const hour = new Date().getHours();
if (hour < 7 || hour >= 21) {
    document.body.classList.add("dark");
}