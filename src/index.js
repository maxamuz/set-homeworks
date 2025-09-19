import './css/style.css';

import './js/app';

// TODO: write your code in app.js

// src/index.js
import Team from './Team';

// Создание команды
const team = new Team();

// Создание персонажей
const warrior = { name: 'Warrior', level: 10, health: 100 };
const mage = { name: 'Mage', level: 8, health: 80 };
const archer = { name: 'Archer', level: 12, health: 90 };

// Добавление персонажей
try {
  team.add(warrior);
  team.add(mage);
  console.log('Персонажи добавлены');
  
  // Попытка добавить того же персонажа снова
  team.add(warrior); // Это вызовет ошибку
} catch (error) {
  console.log('Ошибка:', error.message);
}

// Добавление нескольких персонажей
team.addAll(archer, { name: 'Healer', level: 7, health: 70 });

// Преобразование в массив
const teamArray = team.toArray();
console.log('Команда:', teamArray);
