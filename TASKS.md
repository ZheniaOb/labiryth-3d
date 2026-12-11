# Labirynt 3D: задания 1–10

Делай по одному заданию. Когда закончишь, напиши «задание N готово», я проверю код и отмечу дальше.
Все пути указаны от `labiryth3D/`. Старый проект (`F:\labyrinth3D`) можно **читать**, но не копировать (кроме карт уровней: это данные).

**Синтаксис TypeScript:** смотри [TS_CHEATSHEET.md](TS_CHEATSHEET.md). Там все конструкции, которые нужны в заданиях 1–10, и расшифровка частых ошибок.

Цель первых 10 заданий: лабиринт «Rozgrzewka» на экране в 3D, со стенами и выходом. Шарика и физики пока нет.

---

## [x] Задание 1. Тип уровня (~10 мин)
**Где:** `src/game/levels.ts`
**Что:**
1. `type Level` с полями `name`, `difficulty`, `par`, `rows` (`rows` — карта, массив строк).
2. `export const LEVELS: Level[]` с одним уровнем «Rozgrzewka» (карта из `F:\labyrinth3D\src\game\maze.js`).

**Куда подключить:** `App.tsx` выводит `LEVELS[0].name` в `<h2>`.
**Готово, если:** на странице видно «Rozgrzewka»; если убрать у уровня `par`, TypeScript подчёркивает ошибку.
**Доки:** [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) · [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [export](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) · [JSX с фигурными скобками](https://react.dev/learn/javascript-in-jsx-with-curly-braces)

---

## [x] Задание 2. Найти символ на карте (5 маленьких шагов, ~20 мин)
Итог задания: функция `findChar(rows, ch)` находит, где на карте стоит символ (например `S`).
Идём к ней маленькими шагами. После каждого шага в консоли браузера (**F12 → Console**) должно появиться то, что указано в «Готово».

### [x] 2.1 Разминка: функция с return (~3 мин)
**Где:** `src/game/maze.ts`
**Что:** `export function countRows(rows: string[]): number` возвращает количество строк в карте.
**Куда подключить:** в `App.tsx` (над `return`) напиши `console.log(countRows(LEVELS[0].rows))`.
**Готово, если:** в консоли `9`.
**Доки:** [Функции](https://learn.javascript.ru/function-basics)

### [x] 2.2 Один цикл (~3 мин)
**Где:** `src/game/maze.ts`
**Что:** `export function printRows(rows: string[]): void` выводит в консоль каждую строку карты вместе с её номером.
Так выглядит цикл `for` в общем виде (пример из доков, не решение):
```ts
for (let i = 0; i < 3; i++) {
  console.log(i); // выведет 0, потом 1, потом 2
}
```
**Куда подключить:** вызови `printRows(LEVELS[0].rows)` в `App.tsx`.
**Готово, если:** в консоли 9 строк, первая `0 ###########`, последняя `8 ###########`.
**Доки:** [Циклы while и for](https://learn.javascript.ru/while-for)

### [x] 2.3 Цикл в цикле (~5 мин)
**Где:** та же `printRows`
**Что:** внутри цикла по строкам добавь второй цикл, по символам текущей строки. Выводи `y x символ`.
**Подсказка:** символ строки берётся так же, как элемент массива, по номеру в `[ ]`.
**Готово, если:** в консоли 99 строк (9 × 11), вторая из них `0 1 #`, последняя `8 10 #`. В DevTools похожие строки могут схлопнуться в одну с цифрой-счётчиком, это нормально.
**Доки:** [Строки → Доступ к символам](https://learn.javascript.ru/string)

### [x] 2.4 Превращаем в поиск (~5 мин)
**Где:** `src/game/maze.ts`
**Что:**
1. Над функциями добавь `export type Cell = { x: number; y: number }` (`x` — столбец, `y` — строка).
2. Скопируй `printRows` под новым именем `findChar(rows: string[], ch: string): Cell | null`.
3. Вместо `console.log` напиши: если символ равен `ch`, верни объект с `x` и `y`.
4. После обоих циклов верни `null` (символа нет на карте).
5. Удали `countRows` и `printRows` вместе с их вызовами в `App.tsx`.

**Куда подключить:** `console.log(findChar(LEVELS[0].rows, 'S'))` в `App.tsx`.
**Готово, если:** `'S'` → `{x: 1, y: 1}`; `'E'` → `{x: 9, y: 7}`; `'X'` → `null`.
**Доки:** [TS: Union Types (`Cell | null`)](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

### [x] 2.5 Показать на странице (~5 мин)
**Где:** `App.tsx`
**Что:** вместо `console.log` выведи координаты старта в разметке, например `Start: 1, 1`.
**Подумай:** TypeScript будет ругаться, потому что результат может быть `null`. Покажи координаты, если они есть, и текст «нет старта», если нет.
**Готово, если:** на странице `Start: 1, 1`, и TypeScript не ругается.
**Доки:** [Conditional Rendering](https://react.dev/learn/conditional-rendering)
**Важно:** если будешь импортировать тип `Cell` в другой файл, пиши `import type { Cell } from ...` (в проекте включён `verbatimModuleSyntax`).

---

## [x] Задание 3. Стена или нет (3 шага, ~12 мин)
Итог задания: функция `isWall(rows, x, y)` отвечает, стоит ли в клетке стена. Всё, что **за пределами карты**, тоже считается стеной: позже шарик не должен улетать за край.

**Внимание к порядку:** функция принимает `(x, y)`, а в массив обращаемся `rows[y][x]`: сначала строка, потом символ. Так было и в `findChar`.

### [x] 3.1 Простая версия (~3 мин)
**Где:** `src/game/maze.ts`
**Что:** `export function isWall(rows: string[], x: number, y: number): boolean` возвращает, равен ли символ в клетке `'#'`.
**Подсказка:** сравнение `a === b` уже само является `true` или `false`, поэтому `if` не нужен. Можно сразу `return` сравнение. Пример не из проекта: `return age >= 18;`.
**Куда подключить:** в `App.tsx`: `console.log(isWall(LEVELS[0].rows, 0, 0), isWall(LEVELS[0].rows, 1, 1));`
**Готово, если:** в консоли `true false`.

### [x] 3.2 Посмотри, что ломается (~2 мин, код не пишешь)
Добавь в `console.log` ещё две точки за краем карты: `(-1, 5)` и `(5, -1)`.
- `(-1, 5)` выдаст `false`, а должно быть `true`: за краем стена.
- `(5, -1)` **уронит страницу** с ошибкой `Cannot read properties of undefined`. Подумай почему: что лежит в `rows[-1]`?

### [x] 3.3 Проверка границ (~5 мин)
**Что:** в **начале** `isWall`, до основного `return`, добавь проверки: если `y` выходит за карту, верни `true`. Потом то же для `x`.
Синтаксис «или» `||` на примере не из проекта:
```ts
if (age < 0 || age > 120) {
  return false;
}
```
**Подумай:** какие `y` допустимы? От `0` до … чего? А для `x` длина какой строки нужна? (Подсказка из задания 2.3.)
**Готово, если:** `(0,0)` → true, `(1,1)` → false, `(-1,5)` → true, `(5,-1)` → true, `(9,7)` → false, и страница не падает.
**Доки:** [Логические операторы `||`](https://learn.javascript.ru/logical-operators)

---

## [x] Задание 4. Пустая доска: первый компонент (3 шага, ~15 мин)
Итог задания: компонент `MazeBoard` рисует белый прямоугольник размером с карту.

### [x] 4.1 Константы размеров (~2 мин)
**Где:** новый файл `src/game/config.ts`
**Что:** две строки, их можно переписать как есть:
```ts
export const CELL = 48;   // размер одной клетки, px
export const WALL_H = 36; // высота стены, px (понадобится в задании 10)
```
**Зачем:** число 48 понадобится в разных файлах. Если оно записано в одном месте, размер клеток потом меняется одной правкой.
**Куда подключить:** пока никуда, подключишь в 4.3.

### [x] 4.2 Компонент без пропсов (~5 мин)
**Где:** новый файл `src/components/MazeBoard.tsx`
**Что:** `export function MazeBoard()` возвращает один `<div>` с фиксированным стилем: ширина `200`, высота `100`, фон `'white'`.
Синтаксис стиля в React (пример не из проекта):
```tsx
<div style={{ width: 300, height: 50, background: 'red' }} />
```
Две пары скобок: внешние `{ }` означают «здесь JS», внутренние `{ }` — объект со стилями. Числа React сам переводит в `px`.
**Куда подключить:** в `App.tsx` импортируй `MazeBoard` и поставь `<MazeBoard />` под `<p>`. Временный `console.log` с `isWall` можно убрать.
**Готово, если:** на странице белый прямоугольник 200 × 100.

### [x] 4.3 Размер из карты через пропс (~8 мин)
**Где:** `MazeBoard.tsx`
**Что:**
1. Над компонентом опиши тип пропсов: `type MazeBoardProps = { rows: string[] };`
2. Компонент принимает пропсы: `export function MazeBoard({ rows }: MazeBoardProps)` (образец в [шпаргалке, раздел 6](TS_CHEATSHEET.md)).
3. Вместо `200` и `100` посчитай размер из карты:
   - ширина = количество **символов в строке** × `CELL`;
   - высота = количество **строк** × `CELL`.

   Какие тут нужны `.length`, ты уже знаешь по заданию 3. Можно взять первую строку: все строки карты одной длины.

**Куда подключить:** в `App.tsx`: `<MazeBoard rows={LEVELS[0].rows} />`
**Готово, если:** прямоугольник 528 × 432 (11 × 48 и 9 × 48). Проверь в DevTools: F12 → Elements, наведи мышь на `<div>`.
**Доки:** [Props](https://react.dev/learn/passing-props-to-a-component) · [Стили в React](https://react.dev/reference/react-dom/components/common#applying-css-styles)

---

## [x] Задание 5. Список стен (~10 мин)
**Где:** `src/game/maze.ts`
**Что:** `export function findWalls(rows: string[]): Cell[]` возвращает координаты **всех** `#`.
**Чем отличается от `findChar`:** `findChar` возвращает первую найденную клетку и выходит. Здесь нужно собрать **все** клетки, поэтому:
1. до циклов заведи пустой массив;
2. в цикле **не** делай `return`, а добавляй найденную клетку в массив;
3. после циклов верни массив.

Синтаксис на примере не из проекта:
```ts
const evens: number[] = [];      // пустой массив, тип указываем сразу
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    evens.push(i);               // push добавляет элемент в конец
  }
}
return evens;                    // [0, 2, 4, 6, 8]
```
**Куда подключить:** временно выведи `findWalls(LEVELS[0].rows).length` в `console.log` в `App.tsx`.
**Готово, если:** для «Rozgrzewka» выходит **59**.
**Доки:** [Array.push](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push)

---

## [x] Задание 6. Плоские стены (3 шага, ~15 мин)
Итог задания: на белой доске нарисован плоский лабиринт из тёмных квадратов.

### [x] 6.1 Одна стена (~6 мин)
**Где:** новый файл `src/components/MazeWall.tsx` + `MazeBoard.tsx`
**Что:**
1. Компонент `MazeWall` с пропсами `x` и `y` (оба `number`). Тип пропсов сделай так же, как `MazeBoardProps`.
2. Он возвращает `<div>` со стилем:
   - `position: 'absolute'`;
   - `left` = `x × CELL`, `top` = `y × CELL`;
   - `width` и `height` = `CELL`;
   - `background: '#222'`.
3. **Важно:** доске в `MazeBoard` добавь `position: 'relative'`. Без этого `left` и `top` будут считаться от края **страницы**, а не доски.

**Куда подключить:** внутри `<div>` доски в `MazeBoard` поставь одну стену для проверки: `<MazeWall x={1} y={0} />`.
**Готово, если:** в верхнем ряду доски, во второй клетке слева, виден тёмный квадрат.
**Доки:** [position](https://developer.mozilla.org/en-US/docs/Web/CSS/position)

### [x] 6.2 Все стены через map (~5 мин)
**Где:** `MazeBoard.tsx`
**Что:**
1. Над `return`: `const walls = findWalls(rows);`
2. Вместо тестовой `<MazeWall x={1} y={0} />` выведи стену для **каждого** элемента `walls` через `.map(...)`. Образец в [шпаргалке, раздел 7](TS_CHEATSHEET.md).

**Готово, если:** на доске плоский лабиринт. В консоли появится **красное предупреждение про `key`**, так и задумано: его исправишь в 6.3.
**Доки:** [Rendering Lists](https://react.dev/learn/rendering-lists)

### [x] 6.3 key (~3 мин)
**Что:** добавь каждой `MazeWall` в `map` пропс `key`.
**Подумай:** `key` должен быть **уникальным** для каждой стены. У стены нет id, но что у каждой стены своё и не повторяется?
<details>
<summary>Подсказка</summary>

Две стены не могут стоять в одной клетке. Склей координаты в строку: `` key={`${w.x}:${w.y}`} ``.
</details>

**Готово, если:** лабиринт на месте, предупреждения про `key` нет.

---

## [x] Задание 7. Клетка → пиксели (~10 мин)
**Где:** `src/game/maze.ts`
**Что:** `export function cellToPx(c: Cell): { left: number; top: number }`.
**Куда подключить:** замени расчёт позиции в `MazeWall` на эту функцию.
**Готово, если:** лабиринт выглядит так же, как после задания 6, но формулы `x * CELL` в компоненте больше нет.
**Зачем:** эта же функция понадобится для выхода, дыр, звёзд и шарика.

---

## [ ] Задание 8. Выход (2 шага, ~10 мин)
Итог задания: в клетке `E` нарисован оранжевый круг.

### [ ] 8.1 Квадрат выхода (~6 мин)
**Где:** `MazeBoard.tsx`
**Что:**
1. Над `return`: `const exit = findChar(rows, 'E');`
2. Внутри доски, после стен, выведи `<div>` выхода **только если `exit` не `null`**. Это `&&` из [шпаргалки, раздел 8](TS_CHEATSHEET.md) и [Conditional Rendering](https://react.dev/learn/conditional-rendering).
3. Стиль: `position: 'absolute'`, `width` и `height` = `CELL`, `background: 'orange'`, а позиция из `cellToPx(exit)`.

Как вставить `left` и `top` из объекта прямо в `style`: оператор `...` (spread) раскладывает объект внутрь другого. Пример не из проекта:
```tsx
const pos = { left: 10, top: 20 };
<div style={{ ...pos, width: 50 }} />   // то же, что { left: 10, top: 20, width: 50 }
```
**Почему не `const { left, top } = cellToPx(exit)` над `return`:** там `exit` ещё может быть `null`, и TypeScript не даст его передать. Внутри `exit && ...` он уже точно не `null`.

**Готово, если:** в правом нижнем углу лабиринта, в клетке `E`, виден оранжевый квадрат.

### [ ] 8.2 Квадрат → круг-кольцо (~4 мин)
**Где:** стиль того же `<div>`
**Что:** замени заливку на кольцо:
- `background: 'orange'` → `border: '4px solid #ff5a1f'`;
- `borderRadius: '50%'` (в React CSS-свойства пишутся в camelCase: `border-radius` → `borderRadius`);
- `boxSizing: 'border-box'`, чтобы рамка не делала круг больше клетки.

**Готово, если:** в клетке `E` оранжевое кольцо ровно в размер клетки.
**Доки:** [border-radius](https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius) · [box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing)

---

## [ ] Задание 9. Наклон доски (~20 мин)
**Где:** `MazeBoard.tsx`, `App.tsx` (+ CSS)
**Что:**
1. Новый пропс `tilt: { x: number; y: number }` (градусы).
2. На доске `transform` с `rotateX` и `rotateY` из `tilt`, плюс `transform-style: preserve-3d`.
3. В `App.tsx` у обёртки доски стоит `perspective`.

**Куда подключить:** `App.tsx` передаёт `tilt={{ x: 30, y: 0 }}`.
**Готово, если:** доска выглядит наклонённой: верхний край уже нижнего.
**Доки:** [perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/perspective) · [transform-style](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style) · [rotateX](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/rotateX)

---

## [ ] Задание 10. Стены поднимаются (~15 мин)
**Где:** `MazeWall.tsx` (+ CSS)
**Что:** у `MazeWall` стоит `transform-style: preserve-3d`, внутри него `<div>` крышки, поднятый на `WALL_H` через `translateZ`.
**Готово, если:** на наклонённой доске тёмные квадраты «висят» над полом и смещены относительно своих клеток.
**Доки:** [translateZ](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translateZ)

---

Следующие задания (11+) будут про боковые грани стен (функция `wallFaces` на основе `isWall`), потом про шарик.
