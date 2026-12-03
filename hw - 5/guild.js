const title = document.querySelector('#library-title');
title.textContent =  "Моя библиотека";

const description = document.querySelector('#library-description');
description.textContent = "Книги для следующего приключения";

const link = document.querySelector('#library-link');
link.textContent = "Посмотреть книги";
link.href = '#books';

title.classList.add('ready');

const books = [
    { title: "Хоббит", author: "Толкин" },
    { title: "Маленький принц", author: "Сент-Экзюпери" },
    { title: "Алиса в Стране чудес", author: "Кэрролл" }
];

const booksBox = document.getElementById("books");

for (const book of books) {
    const card = document.createElement("article");
    card.classList.add("hero-card");

    const name = document.createElement("h3");
    name.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = book.author;

    card.append(name, author);
    booksBox.append(card);
}

const placeholder = document.querySelector("#book-placeholder");
placeholder.remove();

const count = document.querySelector("#book-count");
count.textContent = document.querySelectorAll("#books .hero-card").length;

