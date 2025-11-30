async function runAllTasks() {
    await getUsers();
    await createNewPost();
    await displayPostTitles();
    await displayProducts();
}

async function getUsers() {
    console.log('Завдання 1: Імена користувачів');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const users = await response.json();
        users.forEach(user => {
            console.log(user.name);
        });
    } catch (error) {
        console.error('Помилка при отриманні користувачів:', error);
    }
}

async function displayPostTitles() {
    const apiURL = 'https://jsonplaceholder.typicode.com/posts';
    const outputElement = document.getElementById('task-2-output');
    
    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const posts = await response.json();
        const ul = document.createElement('ul');

        posts.slice(0, 10).forEach(post => {
            const li = document.createElement('li');
            li.textContent = post.title;
            ul.appendChild(li);
        });

        outputElement.appendChild(ul);
        console.log('Завдання 2: Заголовки постів додано на сторінку');

    } catch (error) {
        console.error('Помилка при отриманні постів:', error);
        outputElement.innerHTML = `<p style="color:red;">Помилка завантаження постів: ${error.message}</p>`;
    }
}

async function createNewPost() {
    console.log('Завдання 3: Відповідь сервера на POST-запит');
    const postData = {
        title: "My first post (Created by JS)",
        body: "Hello world! This post was created using the Fetch POST method.",
        userId: 1
    };

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        });

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const result = await response.json();
        console.log('Успішно створено пост. Відповідь сервера:');
        console.log(result);

    } catch (error) {
        console.error('Помилка при створенні поста:', error);
    }
}

async function displayProducts() {
    const apiURL = 'https://fakestoreapi.com/products?limit=6';
    const container = document.getElementById('task-4-output');

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const products = await response.json();
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('product-card');

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>$${product.price.toFixed(2)}</p>
            `;

            container.appendChild(card);
        });

        console.log('Завдання 4: Картки товарів додано на сторінку');

    } catch (error) {
        console.error('Помилка при отриманні товарів:', error);
        container.innerHTML = `<p style="color:red;">Помилка завантаження товарів: ${error.message}</p>`;
    }
}

document.addEventListener('DOMContentLoaded', runAllTasks);