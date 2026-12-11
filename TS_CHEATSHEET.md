# Шпаргалка по TypeScript для проекта

Примеры специально про **другие** вещи (игроки, кнопки), а не про лабиринт. Бери отсюда синтаксис, а логику пиши сам.
Если TypeScript ругается, сначала посмотри раздел «Частые ошибки» в конце.

---

## 1. Базовые типы
```ts
const nick: string = 'Ann';
const score: number = 10;
const isOnline: boolean = true;
const tags: string[] = ['fast', 'new'];      // массив строк
const scores: number[] = [10, 20, 30];       // массив чисел
```
Тип часто можно не писать: TypeScript сам поймёт, что `const a = 5` — это `number`.

---

## 2. Тип объекта (`type`)
```ts
type Player = {
  nick: string;
  score: number;
  team?: string;        // ? — поле необязательное, его можно не указывать
};

const p: Player = { nick: 'Ann', score: 10 };      // ok, team не обязателен
const list: Player[] = [p, { nick: 'Bob', score: 5 }];
```

---

## 3. Функции
```ts
// параметры с типами → после скобок тип результата
function add(a: number, b: number): number {
  return a + b;
}

// ничего не возвращает → void
function logPlayer(p: Player): void {
  console.log(p.nick, p.score);
}

// то же самое стрелкой
const double = (n: number): number => n * 2;
```

---

## 4. Может быть `null` (union `|`)
```ts
// функция возвращает Player ИЛИ null, если не нашла
function findPlayer(list: Player[], nick: string): Player | null {
  for (let i = 0; i < list.length; i++) {
    if (list[i].nick === nick) {
      return list[i];
    }
  }

  return null;
}

const found = findPlayer(list, 'Ann');

// found.score  ← ОШИБКА: found может быть null
if (found !== null) {
  console.log(found.score);    // ok: внутри if TypeScript знает, что не null
}

console.log(found?.score);     // ok: ?. вернёт undefined, если found === null
```

---

## 5. Экспорт и импорт
```ts
// players.ts
export type Player = { nick: string; score: number };
export function add(a: number, b: number): number { return a + b; }

// App.tsx
import { add } from './players.ts';          // функции и значения
import type { Player } from './players.ts';  // ТИПЫ — только через import type
```

---

## 6. React-компонент с пропсами
```tsx
type ButtonProps = {
  label: string;
  size: number;
};

export function BigButton({ label, size }: ButtonProps) {
  return <button style={{ fontSize: size }}>{label}</button>;
}

// использование:
<BigButton label="Start" size={24} />
```
Числа в `style` React сам переводит в пиксели: `width: 48` → `48px`.

---

## 7. Список в JSX
```tsx
const players: Player[] = [/* ... */];

<ul>
  {players.map((p) => (
    <li key={p.nick}>{p.nick}: {p.score}</li>
  ))}
</ul>
```
`key` нужен уникальный для каждого элемента списка.

---

## 8. Показать одно или другое (из‑за `null`)
```tsx
const found = findPlayer(list, 'Ann');

<p>{found ? `Score: ${found.score}` : 'нет игрока'}</p>
```

---

## Частые ошибки: что значат и как исправить
| Текст ошибки (кусок) | Что значит | Что делать |
|---|---|---|
| `'x' is possibly 'null'` | значение может быть `null` | проверь `if (x !== null)` или используй `x?.` |
| `Property 'par' is missing in type` | в объекте не хватает поля | добавь поле или сделай его необязательным (`par?:`) |
| `Type 'string' is not assignable to type 'number'` | положил не тот тип | проверь, что значение совпадает с типом в `type` |
| `... is a type and must be imported using a type-only import ... 'verbatimModuleSyntax'` | импортируешь тип обычным `import` | замени на `import type { ... }` |
| `'x' is declared but its value is never read` | переменная или импорт не используются | удали их или используй |
| `Function lacks ending return statement` | не все пути функции что-то возвращают | добавь `return` в конце (например `return null`) |
