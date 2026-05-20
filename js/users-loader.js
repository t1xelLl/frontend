window.addEventListener("load", () => {
    void loadUsers();
});

async function loadUsers() {
    const preloader = document.getElementById("users-preloader");
    const list = document.getElementById("users-list");

    let url;

    if (Math.random() > 0.5) {
        url = "https://jsonplaceholder.typicode.com/users?_limit=5";
    } else {
        url = "https://jsonplaceholder.typicode.com/users?_start=5&_limit=5";
    }

    try {
        const response = await fetch(url);
        const users = await response.json();

        preloader.style.display = "none";

        list.innerHTML = users
            .map(
                (u) => `
        <article class="user-card">
            <h3>${u.name} (${u.username})</h3>

            <p class="user-field"><strong>Email:</strong> ${u.email}</p>
            <p class="user-field"><strong>Адрес:</strong> 
                ${u.address.city}, ${u.address.street}, ${u.address.suite}
            </p>
            <p class="user-field"><strong>Телефон:</strong> ${u.phone}</p>
            <p class="user-field"><strong>Сайт:</strong> ${u.website}</p>
            <p class="user-field"><strong>Компания:</strong> ${u.company.name}</p>
        </article>
    `
            )
            .join("");

    } catch (e) {
        preloader.style.display = "none";
        list.innerHTML = `<p class="error-msg">⚠ Ошибка загрузки данных</p>`;
    }
}
