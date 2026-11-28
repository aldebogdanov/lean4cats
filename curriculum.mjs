import { book } from "./book.mjs";
import { expedition, advanced, lectures, practice, supplements, projects, extended } from "./expedition.mjs";
import { journey } from "./story.mjs";

const material = new Map(
  [...expedition, ...advanced, ...lectures, ...practice, ...supplements, ...projects, ...extended].map((lesson) => [lesson.id, lesson]),
);

const sections = [
  ["small-categories", "cancellation", "epimorphisms", "terminal", "isomorphism", "exponentials", "bifunctors", "kleisli"],
  ["logic", "curry-howard", "dependent", "instances", "termination"],
  ["declarative", "limits", "pushout", "free-monoids", "representable", "yoneda", "yoneda-embedding"],
  ["hom", "adjunction", "free-forgetful", "monad", "effects", "categorical-monad", "comonad", "f-algebras", "anamorphism"],
  ["monad-algebras", "ends", "coends", "kan", "enriched", "topoi", "lawvere", "monoids-monads"],
  ["profunctors", "lenses", "string-diagrams", "bicategories"],
  ["collections", "errors-io", "lake", "mathlib", "verification", "contracts", "mvcgen", "automation", "macros", "elaboration", "tactics", "axioms", "external"],
];

export const moreChapters = sections.map(([first]) => {
  const act = journey.acts.find(({ first: id }) => id === first);
  if (!act) throw new Error("Missing journey act: " + first);
  return act;
});
export const moreLessons = sections.flatMap((ids) => ids.map((id) => {
  const lesson = material.get(id);
  if (!lesson) throw new Error("Missing curriculum lesson: " + id);
  return lesson;
}));

const bookLessons = [
  ["Композиция", "composition", "identity"],
  ["Типы и функции", "functions", "cancellation", "epimorphisms"],
  ["Примеры категорий", "small-categories", "terminal"],
  ["Категория Клейсли", "kleisli"],
  ["Произведения и копроизведения", "products", "sums"],
  ["Алгебраические типы", "inductive", "isomorphism"],
  ["Функторы", "map"],
  ["Функториальность", "bifunctors", "profunctors"],
  ["Типы функций", "exponentials", "curry-howard"],
  ["Естественные преобразования", "naturality", "bicategories"],
  ["Декларативное программирование", "declarative"],
  ["Пределы и копределы", "limits", "pushout"],
  ["Свободные моноиды", "free-monoids"],
  ["Представимые функторы", "representable"],
  ["Лемма Йонеды", "yoneda"],
  ["Вложение Йонеды", "yoneda-embedding"],
  ["Хом-функтор", "hom"],
  ["Сопряжения", "adjunction"],
  ["Свободные и забывающие функторы", "free-forgetful"],
  ["Монады в программировании", "monad"],
  ["Эффекты", "effects"],
  ["Монады категориально", "categorical-monad"],
  ["Комонады", "comonad"],
  ["F-алгебры", "f-algebras", "anamorphism"],
  ["Алгебры монад", "monad-algebras"],
  ["Концы и ко-концы", "ends", "coends"],
  ["Расширения Кана", "kan"],
  ["Обогащённые категории", "enriched"],
  ["Топосы", "topoi"],
  ["Теории Ловера", "lawvere"],
  ["Монады, моноиды и категории", "monoids-monads"],
];

const videoParts = [
  [
    ["1.1–1.2", "Мотивация и категории", "composition", "identity"],
    ["2.1–2.2", "Функции, эпи и моно", "epimorphisms", "cancellation"],
    ["3.1–3.2", "Порядки, моноиды и Клейсли", "small-categories", "kleisli"],
    ["4.1–4.2", "Конечные и начальные объекты, произведения", "terminal", "products"],
    ["5.1–5.2", "Копроизведения и алгебраические типы", "sums", "inductive"],
    ["6.1–6.2", "Функторы", "map"],
    ["7.1–7.2", "Бифункторы, моноидальные категории и профункторы", "bifunctors", "string-diagrams", "profunctors"],
    ["8.1–8.2", "Экспоненты и Карри–Ховард–Ламбек", "exponentials", "curry-howard"],
    ["9.1–9.2", "Естественные преобразования и бикатегории", "naturality", "bicategories"],
    ["10.1–10.2", "Монады и моноиды эндофункторов", "monad", "monoids-monads"],
  ],
  [
    ["1.1–1.2", "Декларативный подход и пределы", "declarative", "limits"],
    ["2.1–2.2", "Пределы, функторы и естественность", "limits", "naturality"],
    ["3.1–3.2", "Пределы, копределы и свободные моноиды", "pushout", "free-monoids"],
    ["4.1–4.2", "Представимость и лемма Йонеды", "representable", "yoneda"],
    ["5.1–5.2", "Вложение Йонеды и сопряжения", "yoneda-embedding", "adjunction"],
    ["6.1–6.2", "Примеры сопряжений и монады", "adjunction", "free-forgetful", "categorical-monad"],
    ["7.1–7.2", "Комонады", "comonad"],
    ["8.1–8.2", "F-алгебры, свёртки и развёртки", "f-algebras", "anamorphism"],
    ["9.1–9.2", "Линзы", "lenses"],
  ],
  [
    ["1.1–1.2", "Обзор", "composition", "adjunction", "monad"],
    ["2.1–2.2", "Струнные диаграммы", "string-diagrams"],
    ["3.1–3.2", "Сопряжения, монады и их алгебры", "adjunction", "categorical-monad", "monad-algebras"],
    ["4.1–4.2", "Алгебры монад", "monad-algebras"],
    ["5.1–5.2", "Эйленберг–Мур и Ловер", "monad-algebras", "lawvere"],
    ["6.1–6.2", "Профункторы и концы", "profunctors", "ends"],
    ["7.1–7.2", "Преобразования как концы, ко-концы", "ends", "coends"],
  ],
];

export function renderCourseMap(lessons) {
  const lookup = new Map(lessons.map((lesson) => [lesson.id, lesson.label]));

  const link = (text, href) => {
    const anchor = document.createElement("a");
    anchor.textContent = text;
    anchor.href = href;
    return anchor;
  };

  function addLinks(row, ids) {
    for (const id of ids) {
      const text = lookup.get(id);
      if (!text) throw new Error("Unknown lesson in course map: " + id);
      row.append(" · ", link(text, "#" + id));
    }
  }

  const bookList = document.getElementById("book-map");
  bookLessons.forEach(([title, ...ids], index) => {
    const row = document.createElement("li");
    row.append(link(title, "https://bartoszmilewski.com" + book[index]));
    addLinks(row, ids);
    bookList.append(row);
  });

  videoParts.forEach((topics, index) => {
    const list = document.getElementById("lecture-part-" + (index + 1));
    for (const [number, title, ...ids] of topics) {
      const row = document.createElement("li");
      row.append(number + " " + title);
      addLinks(row, ids);
      list.append(row);
    }
  });
}
