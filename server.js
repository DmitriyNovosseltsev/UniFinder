const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json());

// ДОБАВЬ ВОТ ЭТУ СТРОЧКУ:
app.use(express.static(__dirname)); // Раздаем файлы сайта (HTML, CSS, JS) в интернет

// Настройка подключения к базе данных MySQL
const db = mysql.createConnection({
    host: 'localhost',
    port: '5808',
    user: 'root',
    password: '580812385808Dima', // <-- Впиши свой пароль сюда
    database: 'unifinder_db'
});

// Проверка подключения
db.connect((err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных:', err);
        return;
    }
    console.log('Успешно подключились к MySQL!');
});

// Создаем API для получения списка университетов
app.get('/api/universities', (req, res) => {
    db.query('SELECT * FROM universities', (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Ошибка сервера при запросе к БД' });
            return;
        }
        res.json(results); // Отправляем данные на сайт
    });
});

// Запуск сервера на порту 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Сервер запущен! API доступно по адресу: http://localhost:${PORT}/api/universities`);
});