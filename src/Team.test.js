// src/Team.test.js
import Team from './Team';

describe('Team', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = { name: 'Warrior', level: 10 };
    character2 = { name: 'Mage', level: 8 };
    character3 = { name: 'Archer', level: 12 };
  });

  test('should create an empty team', () => {
    expect(team.members.size).toBe(0);
  });

  test('should add a character to the team', () => {
    team.add(character1);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('should throw an error when adding duplicate character', () => {
    team.add(character1);
    expect(() => team.add(character1)).toThrow('Персонаж уже существует в команде');
  });

  test('should add multiple characters with addAll', () => {
    team.addAll(character1, character2, character3);
    expect(team.members.size).toBe(3);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.has(character2)).toBe(true);
    expect(team.members.has(character3)).toBe(true);
  });

  test('should not throw error for duplicates in addAll', () => {
    team.addAll(character1, character2);
    expect(() => team.addAll(character1, character3)).not.toThrow();
    expect(team.members.size).toBe(3);
  });

  test('should convert team to array', () => {
    team.addAll(character1, character2, character3);
    const array = team.toArray();
    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(3);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
    expect(array).toContain(character3);
  });

  test('should maintain unique characters when converting to array', () => {
    team.add(character1);
    team.addAll(character1, character2);
    const array = team.toArray();
    expect(array.length).toBe(2);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
  });
});