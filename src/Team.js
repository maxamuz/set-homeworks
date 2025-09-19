// src/Team.js
export default class Team {
  constructor() {
    this.members = new Set();
  }

  /**
   * Добавляет одного персонажа в команду
   * @param {Object} character - объект персонажа
   * @throws {Error} если персонаж уже существует в команде
   */
  add(character) {
    if (this.members.has(character)) {
      throw new Error('Персонаж уже существует в команде');
    }
    this.members.add(character);
  }

  /**
   * Добавляет произвольное количество персонажей в команду
   * @param {...Object} characters - объекты персонажей
   */
  addAll(...characters) {
    characters.forEach((character) => {
      this.members.add(character);
    });
  }

  /**
   * Конвертирует Set в массив
   * @returns {Array} массив персонажей
   */
  toArray() {
    return Array.from(this.members);
  }
}