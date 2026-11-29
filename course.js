import { moreLessons, moreChapters, renderCourseMap } from "./curriculum.mjs";
import { journey } from "./story.mjs";

const lessons = [
  {
    id: "functions", title: "Первая функция", label: "Функции",
    story: [
      "В три часа ночи в окошко пекарни постучали. Пока Лемма возилась со щеколдой, гость ушёл. На подоконнике осталась жестянка с дырочками в крышке. Изнутри пахло копотью. На записке уцелели три слова «до первого поезда» и половина круглой печати. Такие печати хранят в железнодорожном архиве. Туда ещё можно успеть ночным поездом.",
      "Пончик сунул в дорожный мешок три сухарика. Лемма добавила ещё два. «Пять, — сказал он. — Если на вокзале опять спросят, куда делся шестой, у нас хотя бы будет запись».",
    ],
    diagram: `def addTreat (n : Nat) : Nat :=
  n + 1

#eval addTreat 2    -- 3
#check addTreat     -- addTreat (n : Nat) : Nat
#check (fun n : Nat => addTreat n)  -- Nat → Nat`,
    explanation: [
      "Прочти `def addTreat (n : Nat) : Nat := n + 1` как маленькую программу. Её имя — `addTreat`. В скобках мы дали входу имя `n` и тип `Nat`. У этого типа есть значения `0`, `1`, `2` и так далее. Второе `: Nat` указывает тип ответа. После `:=` написано, как его получить.",
      "Чтобы вызвать функцию, поставь аргумент после пробела. Для `addTreat 2` подставь двойку вместо `n`. Получится `2 + 1`, то есть `3`. Строка `#eval addTreat 2` поручает это вычисление Lean. Синее подчёркивание у команды со значком ⓘ ведёт к сообщению с результатом.",
      "У `#check` другой вопрос — какой тип у выражения? На `#check addTreat` Lean ответит `addTreat (n : Nat) : Nat`. По этой строке видно, что функция берёт одно натуральное число и возвращает натуральное. Такой тип коротко записывают `Nat → Nat`. Вторая команда `#check` в образце показывает стрелку у анонимной функции. Её запись `fun` разберём в следующем уроке.",
      "Справа уже есть функция для одного сухарика. Вторая пока содержит `sorry` — так в учебном коде оставляют место для ответа. Поэтому у `#eval addTwoTreats 3` поначалу будет ошибка. Чтобы прибавить второй сухарик, передай результат первого вызова той же функции ещё раз. Внутренний вызов возьми в скобки.",
    ],
    exercise: "Найди слово `sorry` в теле `addTwoTreats`. На его месте вызови `addTreat` дважды. Поставь курсор на `#eval addTwoTreats 3`. Когда увидишь `5`, сравни вывод двух команд `#check` ниже.",
    hint: "Можно применить `addTreat` два раза. Скобки в `addTreat (addTreat n)` группируют внутренний вызов.",
    solution: "addTreat (addTreat n)",
    code: `def addTreat (n : Nat) : Nat :=
  n + 1

def addTwoTreats (n : Nat) : Nat :=
  sorry

#eval addTwoTreats 3
#check addTwoTreats
#check (fun n : Nat => addTwoTreats n)`,
  },
  {
    id: "lambda", title: "Функции как аргументы", label: "Лямбды",
    story: "У окошка два рычага. Один удваивает паёк, другой добавляет сухарик. Пончик нажал оба и получил восемь вместо семи. Лемма положила на прилавок три крошки. «Покажи лапой, какой рычаг ты тронул первым».",
    diagram: `def thenDo (f g : Nat → Nat) : Nat → Nat :=
  fun n => g (f n)

#eval thenDo (fun n => n + 1) (fun n => n * 2) 3`,
    explanation: [
      "Тип `Nat → Nat` читается как «функция, которая принимает натуральное число и возвращает натуральное число». `(f g : Nat → Nat)` — сокращение для `(f : Nat → Nat) (g : Nat → Nat)`. Так как аргументы сами функции, `thenDo` — функция высшего порядка.",
      "`fun n => g (f n)` строит функцию. Слева от `=>` имя её аргумента, справа тело. Lean выводит тип `n` из объявленного результата `Nat → Nat`. В явном виде можно написать `fun n : Nat => g (f n)`.",
      "Применение группируется слева. `thenDo f g 3` означает `((thenDo f) g) 3`. После передачи `f` и `g` остаётся функция, которой мы передаём `3`. В примере сначала получается `3 + 1 = 4`, затем `4 * 2 = 8`.",
      "Проверь порядок по телу `g (f n)`. Внутренний вызов `f n` вычисляется первым. Если поменять параметры местами, получится другая функция.",
    ],
    exercise: "Передай в `thenDo` два действия в таком порядке, чтобы из трёх получилось семь. Для проверки поменяй их местами, предскажи результат и верни исходный порядок.",
    hint: "Поменяй порядок двух функций, переданных в `thenDo`.",
    solution: "thenDo (fun n => n * 2) (fun n => n + 1)",
    code: `def thenDo (f g : Nat → Nat) : Nat → Nat :=
  fun n => g (f n)

def doubleThenAdd : Nat → Nat :=
  sorry

#eval doubleThenAdd 3`,
  },
  {
    id: "equality", title: "Первое доказательство", label: "Равенство",
    story: "«Сколько бы ты ни положил в мешок, мои две добавки сработают одинаково», — говорит Лемма. Вера, ночная дежурная, отодвигает счёты. «Тогда можно обойтись без взвешивания каждого пассажира?»",
    diagram: `example (n : Nat) : addTreat n = n + 1 := by
  rfl`,
    explanation: [
      "У функции после двоеточия стоит тип результата. У `example` там стоит утверждение, например `addTreat n = n + 1`. Это высказывание типа `Prop`. После `:=` Lean ожидает доказательство этого высказывания. Параметр `n : Nat` произвольный: один и тот же аргумент доказательства должен сработать для любого числа.",
      "`by` открывает блок тактик. Тактика — инструкция для построения доказательства. Окно целей показывает переменные и известные факты над знаком `⊢`, а то, что осталось доказать, — после него. В первом примере контекст содержит `n : Nat`, а цель — `addTreat n = n + 1`.",
      "`rfl` работает, когда две стороны совпадают по вычислениям, доступным Lean при проверке типов. Раскрой `addTreat n` по определению и получишь `n + 1` с обеих сторон. Это называется дефиниционным равенством.",
      "Чтобы увидеть изменение цели, поставь курсор сначала в начале строки `rfl`, потом в конце этой строки. Закрытая цель означает, что Lean построил и проверил доказательство. `example` служит разовой проверкой. Позже мы дадим доказательству имя через `theorem` и переиспользуем его.",
    ],
    exercise: "Прочти равенство в первом `example` и раскрой `addTreat` мысленно. Проделай это дважды во втором примере. Когда по обе стороны получишь одно выражение, замени `sorry` тактикой из образца.",
    hint: "После раскрытия `addTreat` слева получится `(n + 1) + 1`. Попробуй `rfl`.",
    solution: "rfl",
    code: `def addTreat (n : Nat) : Nat := n + 1

example (n : Nat) : addTreat n = n + 1 := by
  rfl

example (n : Nat) : addTreat (addTreat n) = (n + 1) + 1 := by
  sorry`,
  },
  {
    id: "composition", title: "Кошачий маршрут", label: "Композиция",
    story: "Пёс спит поперёк прохода. Лемма прокладывает путь через подоконник, лавку и багажную тележку. Пончик срисовал его на две бумажки. Где разорвать полоску, чтобы на стыке не понадобился ещё один прыжок?",
    diagram: "Коврик → Миска → Окно → Диван",
    explanation: [
      "В `thenDo` все функции работали с `Nat`. Здесь `A`, `B` и `C` — параметры типа `Type`. Фигурные скобки делают их неявными. В `comp g f` Lean восстанавливает типы по аргументам `g` и `f`.",
      "В `comp h (comp g f)` внутренний вызов даёт стрелку `A → C`. Во второй расстановке скобок `comp h g` даёт `B → D`. Оба внешних вызова в итоге имеют тип `A → D`.",
      "Проверь закон на бумаге подстановкой тела `comp`. В обоих случаях получается `fun x => h (g (f x))`. В этом примере такого вычисления достаточно для `rfl` даже при сравнении функций целиком.",
    ],
    category: ["Категория задаёт объекты, морфизмы (стрелки) между объектами, способ композиции и тождественную стрелку для каждого объекта. Если `f : A → B` и `g : B → C`, их композиция `g ∘ f : A → C` идёт сначала по `f`, затем по `g`.", "У композиции два требования: она ассоциативна, а тождественные стрелки нейтральны слева и справа. В этом уроке проверяем ассоциативность. Следующий урок проверяет тождества.", "В нашем примере объекты — типы Lean, а морфизмы — функции. Это позволяет использовать обычные типы функций для записи стрелок. Схема с ковриком и диваном иллюстрирует порядок стрелок."],
    exercise: "Проследи путь одного аргумента через `f`, `g` и `h` по обе стороны равенства. Если порядок вызовов совпал, закрой цель той же тактикой, что в уроке про равенство.",
    hint: "Раскрой `comp` с обеих сторон. Lean увидит одну и ту же функцию. Попробуй `rfl`.",
    solution: "rfl",
    reading: "https://bartoszmilewski.com/2014/11/04/category-the-essence-of-composition/",
    code: `def comp {A B C : Type} (g : B → C) (f : A → B) : A → C :=
  fun x => g (f x)

example {A B C D : Type} (f : A → B) (g : B → C) (h : C → D) :
    comp h (comp g f) = comp (comp h g) f := by
  sorry`,
  },
  {
    id: "identity",
    title: "Маршрут без перемещения",
    label: "Тождества",
    story: "На тележке надпись «Дожидаться звонка здесь». Пончик послушно обошёл её кругом и вернулся на то же место. «Вот это слово “здесь”, — сказала Лемма, — обошлось тебе в четыре лишних шага».",
    diagram: `def stay {A : Type} (a : A) : A := a

-- f : A → B
-- stay (f a) = f a
-- f (stay a) = f a`,
    category: [
      "Тождественная стрелка `id_A : A → A` ведёт из объекта в него же. Для `f : A → B` два закона имеют вид `id_B ∘ f = f` и `f ∘ id_A = f`. Индексы важны: тождество действует на том конце стрелки, где мы его ставим.",
      "У типа `A` тождество — функция, возвращающая свой аргумент. Lean уже предоставляет такую функцию под именем `id`. Здесь выпишем свою версию `stay`, чтобы видеть её тело.",
    ],
    explanation: [
      "В `comp stay f` тип `f : A → B` подсказывает Lean, что `stay` здесь имеет тип `B → B`. В `comp f stay` тип `stay` выбирается как `A → A`, чтобы его выход совпал с входом `f`.",
      "Первое утверждение в редакторе показывает готовое доказательство. Для второго подставь определения `comp` и `stay`, как в уроке про ассоциативность.",
    ],
    exercise: "Прочти уже доказанный закон. Во втором тождественная функция стоит с другой стороны композиции. Подставь мысленно произвольный вход и докажи, что результат опять равен результату исходной функции.",
    hint: "Раскрой `comp f stay` до `fun x => f (stay x)`. После вычисления `stay x` Lean может закрыть цель тактикой `rfl`.",
    solution: "rfl",
    reading: "https://bartoszmilewski.com/2014/11/04/category-the-essence-of-composition/",
    code: `def comp {A B C : Type} (g : B → C) (f : A → B) : A → C :=
  fun x => g (f x)

def stay {A : Type} (a : A) : A := a

example {A B : Type} (f : A → B) : comp stay f = f := by
  rfl

example {A B : Type} (f : A → B) : comp f stay = f := by
  sorry`,
  },
  {
    id: "map", title: "Кот в коробке", label: "Функтор",
    story: "Вера заглядывает в переноску и готовит ошейник. В пустой переноске звенит только пряжка. «Эту тоже записывать в пассажиры?» — спрашивает Пончик.",
    diagram: "Option A → Option B → Option C",
    explanation: [
      "`Option A` имеет два конструктора. `none` представляет отсутствие значения, `some a` хранит значение `a : A`. `Option.map f x` применяет `f` к содержимому `some`. В записи `x.map f` Lean подставляет `x` на место аргумента типа `Option A`.",
      "`cases x` создаёт цель для каждого конструктора. В случае `none` обе стороны вычисляются в `none`. В случае `some a` обе вычисляются в `some (g (f a))`. Здесь хватает `rfl` в каждом случае.",
      "Попробуй выполнить `cases x` отдельно и прочитать обе цели. В образце строки `| none =>` и `| some a =>` выбирают соответствующие ветки. Оператор `<;>` позволяет записать тот же ход короче: `cases x <;> rfl` запускает `rfl` во всех получившихся целях.",
    ],
    category: ["Функтор переводит объекты одной категории в объекты другой и стрелки в стрелки. Если `f : A → B`, то его образ идёт из образа `A` в образ `B`. Для `Option` объект `A` переходит в `Option A`, а стрелка `f` — в `Option.map f`.", "Функтор сохраняет тождественные стрелки и композицию. Первый закон говорит, что `map id` ничего не меняет. Второй говорит, что два последовательных `map` дают то же, что один `map` от композиции. В редакторе первый закон дан как разобранный образец, второй предстоит доказать."],
    exercise: "Разбери оба варианта `x`. Посмотри, какой результат дают обе стороны для `none`, затем для `some a`. Закрой обе цели.",
    hint: "Разбери `x` командой `cases x`. В каждом случае вычисления по обеим сторонам совпадут.",
    solution: "cases x <;> rfl",
    reading: "https://bartoszmilewski.com/2015/01/20/functors/",
    code: `example {A : Type} (x : Option A) : x.map id = x := by
  cases x with
  | none => rfl
  | some a => rfl

example {A B C : Type} (f : A → B) (g : B → C) (x : Option A) :
    (x.map f).map g = x.map (fun a => g (f a)) := by
  sorry`,
  },
  {
    id: "naturality", title: "Из коробки в очередь", label: "Естественность",
    story: "Можно надеть ошейник прямо в переноске, а можно сначала позвать пассажира на посадку. Пончик дважды переписал список и оставил свободное место для кота, который так и не пришёл. Поезд трогается, пора сверять списки.",
    diagram: "Option A ── map f ──▶ Option B\n   │                    │\n   ▼                    ▼\n List A  ── map f ──▶  List B",
    explanation: [
      "`List A` — тип списков, `[]` — пустой список, `[a]` — список из одного элемента. В `queue` строки `| none =>` и `| some a =>` задают тело для каждого конструктора входного `Option A`. Lean проверяет, что обе ветки возвращают `List A`.",
      "Мы формулируем равенство путей по значениям. Левая сторона `queue (x.map f)` сначала применяет `f` в коробке. Правая `(queue x).map f` сначала переводит коробку в список. Аргумент `x` произвольный, как `n` в первом доказательстве.",
      "Проследи обе ветки, прежде чем писать тактику. При `none` обе дороги дают `[]`. При `some a` обе дают `[f a]`. Теперь можно воспользоваться тем же разбором случаев, что и в законе для `Option.map`.",
    ],
    category: ["Естественное преобразование между двумя функторами `F` и `G` с общей исходной и общей целевой категорией состоит из стрелки `η_A : F A → G A` для каждого объекта `A`. Здесь `F` — `Option`, `G` — `List`, а компонент `η_A` — `queue` для типа `A`.", "Естественность требует равенства двух путей для каждой стрелки `f : A → B`. Сначала можно применить образ `f` в `F`, затем компонент `η_B`. Второй путь идёт через `η_A` и образ `f` в `G`. Когда пути равны, говорят, что квадрат коммутирует."],
    exercise: "Сравни два способа получить список. Что попадёт в него при пустой переноске? А при занятой? Докажи равенство разбором `x`.",
    hint: "Снова разбери `x`. Для `some a` обе дороги дадут список с единственным элементом `f a`.",
    solution: "cases x <;> rfl",
    reading: "https://bartoszmilewski.com/2015/04/07/natural-transformations/",
    code: `def queue {A : Type} : Option A → List A
  | none => []
  | some a => [a]

example {A B : Type} (f : A → B) (x : Option A) :
    queue (x.map f) = (queue x).map f := by
  sorry`,
  },
  {
    id: "products", title: "Два предмета в одной описи", label: "Пары",
    story: "Тележку качнуло. В багажном вагоне уже двенадцать одинаковых жестянок. Хорошо, что Пончик привязал бирку с именем хозяйки. Плохо, что такая хозяйка едет ещё и в соседнем вагоне.",
    diagram: `def ticket : Nat × String := (3, "Пончик")

#eval ticket.1   -- 3
#eval ticket.2   -- "Пончик"`,
    explanation: [
      "`A × B` — запись для `Prod A B`. Значение `(a, b)` хранит сразу оба поля. `p.1` и `p.2` выбирают первое и второе. В примере число `3` и строка `\"Пончик\"` могут иметь разные типы.",
      "У `pairUp` три аргумента. Функции `f` и `g` имеют общий вход `X`. Значение `x : X` передаём каждой функции, чтобы получить `f x : A` и `g x : B`. Возвращаем оба результата в одной паре.",
      "Проверка под определением берёт первую проекцию. После подстановки тела Lean вычисляет `(f x, g x).1` до `f x`. Второе уравнение можно проверить тем же способом для `.2`.",
    ],
    category: ["Произведение объектов `A` и `B` — объект `P` с двумя проекциями из `P` в `A` и `B`. Его универсальное свойство: для любого `X` и любых стрелок `f : X → A` и `g : X → B` существует единственная стрелка `X → P`, которая после обеих проекций даёт исходные `f` и `g`.", "В категории типов `P` — тип пар `A × B`. Стрелка существует, потому что на каждом `x` мы можем собрать пару результатов. Она единственна, потому что обе проекции определяют каждое значение пары. Задание проверяет уравнения для проекций у построенной стрелки."],
    exercise: "Собери из `f x` и `g x` одну пару в `pairUp`. Проверь два примера ниже. Каждый извлекает своё поле из твоего результата.",
    hint: "Примени `f` и `g` к одному входу `x` и запиши результаты через запятую в скобках.",
    solution: "(f x, g x)",
    reading: "https://bartoszmilewski.com/2015/01/07/products-and-coproducts/",
    code: `def pairUp {X A B : Type} (f : X → A) (g : X → B) (x : X) : A × B :=
  sorry

example {X A B : Type} (f : X → A) (g : X → B) (x : X) :
    (pairUp f g x).1 = f x := by
  rfl

example {X A B : Type} (f : X → A) (g : X → B) (x : X) :
    (pairUp f g x).2 = g x := by
  rfl`,
  },
  {
    id: "sums", title: "Две двери для одного багажа", label: "Суммы",
    story: "В щель под дверью просовывают квитки двух видов. На синем стоит номер, на жёлтом написано имя. Лемма уже читает жёлтые. Синие пока скапливаются под хвостом Пончика.",
    diagram: `def gate : Nat ⊕ String → String
  | .inl n => toString n
  | .inr name => name

#eval gate (.inl 3)
#eval gate (.inr "Пончик")`,
    explanation: [
      "`A ⊕ B` — это `Sum A B`. Значение несёт один из двух вариантов: `Sum.inl a` или `Sum.inr b`. Метка конструктора позволяет различить варианты даже тогда, когда `A` и `B` совпадают.",
      "В `match s with` Lean проверяет, какой конструктор построил `s`. Шаблон `.inl a` связывает имя `a` с содержимым левого варианта. В правой ветке `.inr b` таким же образом появляется `b`. Запись с точкой возможна, поскольку Lean знает тип `s`.",
      "В `gate` обе ветки дают `String`. В `route` результат обеих веток должен иметь тип `Z`, который известен из сигнатур обработчиков. Проверочный пример подставляет число через левый вход и использует `rfl` после вычисления.",
    ],
    category: ["Копроизведение объектов `A` и `B` — объект `S` с входящими стрелками `A → S` и `B → S`. Для любых двух стрелок `left : A → Z` и `right : B → Z` существует единственная общая стрелка `S → Z`, которая на левом входе ведёт себя как `left`, а на правом — как `right`.", "На типах `S` — сумма `A ⊕ B`, а входящие стрелки — `Sum.inl` и `Sum.inr`. Любой элемент суммы приходит через одну из этих стрелок. Поэтому два уравнения для входов определяют поведение общей стрелки на всех элементах."],
    exercise: "Посмотри, что получает готовая правая ветка `route`. Допиши левую для значения `a`. Проверка под определением должна закрыться с помощью `rfl`.",
    hint: "В левой ветке `a` имеет тип `A`, а `left` принимает `A` и возвращает `Z`.",
    solution: "left a",
    reading: "https://bartoszmilewski.com/2015/01/07/products-and-coproducts/",
    code: `def route {A B Z : Type} (left : A → Z) (right : B → Z) (s : A ⊕ B) : Z :=
  match s with
  | .inl a => sorry
  | .inr b => right b

example : route (fun n : Nat => n + 1) String.length (.inl 3) = 4 := by
  rfl`,
  },
  {
    id: "inductive", title: "Посылка внутри посылки", label: "Свои типы",
    story: "Жестянку завернули вместе с фонарём, свёрток связали с запасным стеклом, а всю связку сочли одним местом. Архивариус клянётся, что принял три вещи. Кажется, оба счёта честные.",
    diagram: `inductive Cargo where
  | parcel
  | bundle (left right : Cargo)

def parcels : Cargo → Nat
  | .parcel => 1
  | .bundle l r => parcels l + parcels r`,
    explanation: [
      "`inductive Cargo where` вводит тип и перечисляет его конструкторы. `Cargo.parcel : Cargo` — один груз без полей. `Cargo.bundle : Cargo → Cargo → Cargo` принимает два груза и строит связку. Если тип известен, можно писать `.parcel` и `.bundle`.",
      "Нарисуй `.bundle .parcel (.bundle .parcel .parcel)` как дерево. Каждый лист — одиночная посылка, каждый внутренний узел — связка. В примере три листа.",
      "Строки определения `parcels` задают уравнение для каждого конструктора. Для листа возвращаем `1`. Для связки вызываем `parcels l` и `parcels r` и складываем ответы.",
      "Это структурная рекурсия. Вызовы получают непосредственные части исходного значения, а каждый груз построен конечным числом применений конструкторов. Lean использует уменьшение аргументов, чтобы принять определение.",
    ],
    exercise: "Лист дерева уже считается за одну посылку. В ветке связки сосчитай содержимое левой и правой частей. Запусти `#eval` на готовом дереве и сверь результат с описью из трёх вещей.",
    hint: "Вызови `parcels` отдельно для `l` и `r`, затем сложи результаты.",
    solution: "parcels l + parcels r",
    code: `inductive Cargo where
  | parcel
  | bundle (left right : Cargo)

def parcels : Cargo → Nat
  | .parcel => 1
  | .bundle l r => sorry

#eval parcels (.bundle .parcel (.bundle .parcel .parcel))`,
  },
  {
    id: "lemmas",
    title: "У доказательства появляется имя",
    label: "Леммы",
    story: "«Есть справка, что от перестановки слагаемых сумма сохраняется?» Архивариус достал том толще себя. Лемма нашла нужную страницу по имени. Пончик на всякий случай записал имя на лапе.",
    diagram: `theorem stampTicket_ok (n : Nat) : stampTicket n = n := by
  rfl

#check stampTicket_ok
#check stampTicket_ok 3`,
    explanation: [
      "Лемма — доказанное утверждение, на которое удобно сослаться в другом доказательстве. В Lean его можно объявить командой `theorem`. Подумай об имени как о записи в библиотеке: проверив доказательство один раз, Lean позволит использовать его по имени.",
      "Посмотри на `stampTicket_ok`. После имени стоят параметр `n : Nat` и обещание `stampTicket n = n`. Команда `#check stampTicket_ok 3` покажет, как подстановка тройки меняет это обещание. Теперь у тебя есть доказательство именно для тройки.",
      "На строке `exact stampTicket_ok 3` Lean сравнивает тип переданного доказательства с целью после `⊢`. Они совпадают, и работа закончена. Тем же способом можно использовать чужую лемму.",
      "Попробуй прочесть имя `Nat.add_comm` по частям. `Nat` указывает, где искать, `add` означает сложение, а `comm` сокращает слово «коммутативность». Лемма говорит, что для любых двух натуральных чисел можно поменять слагаемые местами. Запусти `#check Nat.add_comm`, чтобы увидеть, какие аргументы ей нужны.",
    ],
    exercise: "Прочти тип `Nat.add_comm` через `#check`. Подставь в него `m` и `n` и сравни получившееся равенство с целью после `⊢`. Передай подходящее доказательство в `exact`.",
    hint: "В цели первым слева стоит `m`, затем `n`. Передай аргументы `Nat.add_comm` именно в этом порядке и начни строку с `exact`.",
    solution: "exact Nat.add_comm m n",
    solutionExplanation: "`Nat.add_comm m n` имеет тип `m + n = n + m`. У текущей цели тот же тип, поэтому `exact` её закрывает.",
    code: `def stampTicket (n : Nat) : Nat := n

theorem stampTicket_ok (n : Nat) : stampTicket n = n := by
  rfl

#check stampTicket_ok
#check stampTicket_ok 3
#check Nat.add_comm

example : stampTicket 3 = 3 := by
  exact stampTicket_ok 3

example (m n : Nat) : m + n = n + m := by
  sorry`,
  },
  {
    id: "rewrite",
    prerequisite: "lemmas",
    title: "Исправляем запись в описи",
    label: "Переписывание",
    story: "На старом квитке жестянка проходит под одним номером, на новом под другим. Между страницами сохранилась расписка о замене. Вера даёт Пончику ластик ровно на одну цифру.",
    diagram: `h : before = after
⊢ label (before + 1) = label (after + 1)

rw [h]

⊢ label (after + 1) = label (after + 1)`,
    explanation: [
      "`(h : before = after)` вводит в контекст известное равенство. Внутри доказательства можно обращаться к нему по имени `h`. Само по себе оно говорит о номерах, а в цели сравниваются результаты более сложного выражения с этими номерами.",
      "`rw [h]` ищет в цели выражение с левой стороны равенства и переписывает его правой стороной. В образце `before` меняется на `after` даже внутри `label (before + 1)`. Если после подстановки обе стороны совпадают, `rw` сам закрывает цель.",
      "Для обратного направления есть `rw [← h]`. Так можно заменить `after` на `before`.",
      "В `rw` можно передать и лемму с аргументами. Например, `rw [Nat.add_comm m n]` использует конкретное равенство `m + n = n + m` в более крупном выражении.",
    ],
    exercise: "Найди в цели выражение, совпадающее с правой частью `h`. Примени `rw` в обратном направлении и посмотри, почему равенство закрылось.",
    hint: "Направление `←` берёт правую сторону `h` как шаблон для поиска.",
    solution: "rw [← h]",
    solutionExplanation: "Левая сторона меняется на `label (before + 1)`. Правая уже имеет такой вид, поэтому цель закрывается.",
    code: `def label (n : Nat) : Nat := n + 10

example (before after : Nat) (h : before = after) :
    label (before + 1) = label (after + 1) := by
  rw [h]

example (before after : Nat) (h : before = after) :
    label (after + 1) = label (before + 1) := by
  sorry`,
  },
  {
    id: "simp",
    prerequisite: "rewrite",
    title: "Две правки за один проход",
    label: "Упрощение",
    story: "Архивариус записывает пустые отделения как «ноль плюс груз». На полях одной страницы уже четыре нуля и ни одного свободного усика. Пончик берётся за чистовик.",
    diagram: `#check Nat.add_zero

example (a b : Nat) : (a + 0) + (b + 0) = a + b := by
  simp only [Nat.add_zero]`,
    explanation: [
      "`simp` — тактика упрощения. Она перебирает правила и повторно переписывает подходящие части выражения. Например, `Nat.add_zero n` доказывает `n + 0 = n`. Одно правило подходит и для `a + 0`, и для `b + 0`.",
      "Команда `simp` берёт набор стандартных правил. Запись `simp [marked]` добавляет к ним возможность раскрыть определение `marked`. В список можно также передавать леммы или известные равенства из контекста, как `h` в прошлом уроке.",
      "`simp only [...]` начинает с указанного набора правил вместо стандартных. Это позволяет предсказать ход доказательства. В примере упрощение приводит цель к `a + b = a + b` и закрывает её.",
      "В задаче есть два этапа. Раскрой `marked a` до `0 + a` и `marked b` до `0 + b`. Здесь ноль стоит слева, поэтому нужна другая лемма: `Nat.zero_add n : 0 + n = n`. Один вызов `simp only` может сделать оба этапа.",
    ],
    exercise: "Попробуй `simp only [marked]`. Прочти равенство, которое осталось. Добавь в список правило, которое убирает ноль именно с этой стороны сложения.",
    hint: "В квадратных скобках нужны имя определения `marked` и имя леммы `Nat.zero_add`.",
    solution: "simp only [marked, Nat.zero_add]",
    solutionExplanation: "Раскрытие `marked` создаёт два подвыражения вида `0 + n`. `Nat.zero_add` переписывает оба, и стороны совпадают.",
    code: `def marked (n : Nat) : Nat := 0 + n

#check Nat.add_zero
#check Nat.zero_add

example (a b : Nat) : (a + 0) + (b + 0) = a + b := by
  simp only [Nat.add_zero]

example (a b : Nat) : marked a + marked b = a + b := by
  sorry`,
  },
  {
    id: "nat-induction",
    prerequisite: "simp",
    title: "Одна полка, ещё одна полка",
    label: "Индукция по Nat",
    story: "Лемма проверила нижний ящик. Следующий устроен точно так же, только под ним лежит уже проверенная стопка. «А если ящик номер тысяча?» — «Покажи, что умеешь добавить к стопке один».",
    diagram: `P(n) := 0 + n = n

zero        доказать P(0)
succ n ih   из ih : P(n) доказать P(n.succ)`,
    explanation: [
      "Любое значение `Nat` строится из нуля и конструктора `Nat.succ`, который даёт следующее число. Чтобы доказать свойство `P(n)` для всех натуральных чисел, достаточно доказать базу `P(0)` и шаг от `P(n)` к `P(n.succ)`.",
      "`induction n with` создаёт ветку `zero` и ветку `succ`. В `succ n ih` имя `n` обозначает предыдущее число, а `ih` — индукционное предположение `0 + n = n`. В шаге мы можем пользоваться этим доказательством для меньшего аргумента.",
      "После `⊢` в шаге стоит `0 + n.succ = n.succ`. Лемма `Nat.add_succ` говорит, что `a + b.succ = (a + b).succ`. В нашем случае она превращает левую сторону в `(0 + n).succ`.",
      "Затем `ih` переписывает внутреннее `0 + n` в `n`. После этих двух правок слева и справа остаётся `n.succ`. Те же правила упрощения пригодятся для деревьев, где меньших частей две.",
    ],
    exercise: "В ветке `succ` найди `ih`. Прочти вслух, для какого числа утверждение уже известно. Раскрой сложение с последующим числом и используй `ih`, чтобы закончить шаг.",
    hint: "Передай в список `Nat.add_succ` и `ih`. Базовый случай уже закрыт `rfl`.",
    solution: "simp only [Nat.add_succ, ih]",
    solutionExplanation: "Раскрытие шага сложения даёт `(0 + n).succ`. Равенство `ih` применяется внутри `succ` и обе стороны становятся одинаковыми.",
    code: `#check Nat.add_succ

example (n : Nat) : 0 + n = n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    sorry`,
  },
  {
    id: "induction", title: "Пончик всё перевернул", label: "Индукция",
    story: "Пончик прочёл опись с другого конца и перевернул каждую развилку. Внизу проступили два полукруга. Если поднести квиток к записке из пекарни, получается печать с рисунком фонаря. Архивариус отдаст её, когда сойдётся число посылок.",
    diagram: `mirror (.bundle l r) = .bundle (mirror r) (mirror l)

parcels (mirror cargo) = parcels cargo`,
    explanation: [
      "Начни с крошечного дерева. Две одиночные посылки связаны вместе. После зеркального отражения левая окажется справа, но их всё ещё две. Теперь представь, что с каждой стороны висит целое дерево. Чтобы сосчитать большую связку, достаточно знать, что происходит с каждой половиной.",
      "Именно это даёт `induction cargo with`. В ветке `parcel` посылка одна. Обе стороны вычисляются в единицу, и цель закрывает `rfl`. В ветке `bundle l r ihL ihR` есть две меньшие связки или посылки, `l` и `r`. Для каждой Lean разрешает использовать свойство, которое мы доказываем для всего дерева. Эти доказательства называются индукционными предположениями.",
      "Прочти, например, `ihR : parcels (mirror r) = parcels r`. Оно разрешает заменить число посылок в отражённой правой части числом посылок в исходной правой части. Свойство относится к меньшему дереву, поэтому в доказательстве нет круга.",
      "В готовой строке `simp only [mirror, parcels, ihL, ihR]` первые два имени раскрывают, что делают отражение и подсчёт с узлом. Следующие два дают правила замены для половин. Слово `only` ограничивает набор используемых лемм. Посмотри на оставшуюся цель. Слева теперь `parcels r + parcels l`, справа те же числа в другом порядке.",
      "В уроке про леммы мы уже применяли `Nat.add_comm m n`. Здесь на месте `m` и `n` стоят целые выражения. Заключи каждое в скобки при передаче аргументов.",
    ],
    prerequisite: "nat-induction",
    solutionExplanation: "`Nat.add_comm (parcels r) (parcels l)` — доказательство именно той цели, которая осталась после подстановок. `exact` отдаёт его Lean на проверку.",
    exercise: "Поставь курсор после `simp only` в ветке `bundle`. Запиши два оставшихся слагаемых в том порядке, как они идут слева от равенства. Какие аргументы нужны `Nat.add_comm`, чтобы `exact` закрыл эту цель?",
    hint: "Первое слагаемое слева — `parcels r`. Второе — `parcels l`. Начни с `exact Nat.add_comm` и передай оба слагаемых в скобках.",
    solution: "exact Nat.add_comm (parcels r) (parcels l)",
    code: `inductive Cargo where
  | parcel
  | bundle (left right : Cargo)

def parcels : Cargo → Nat
  | .parcel => 1
  | .bundle l r => parcels l + parcels r

def mirror : Cargo → Cargo
  | .parcel => .parcel
  | .bundle l r => .bundle (mirror r) (mirror l)

example (cargo : Cargo) : parcels (mirror cargo) = parcels cargo := by
  induction cargo with
  | parcel => rfl
  | bundle l r ihL ihR =>
    simp only [mirror, parcels, ihL, ihR]
    sorry`,
  },
  ...moreLessons,
];

const chapters = [...journey.acts.slice(0, 3), ...moreChapters];

const byId = (id) => document.getElementById(id);
const progressKey = "lean4cats:completed:v1";
const lessonIds = new Set(lessons.map(({ id }) => id));
let completed = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(progressKey) ?? "[]");
  if (Array.isArray(stored)) completed = new Set(stored.filter((id) => lessonIds.has(id)));
} catch {
  completed = new Set();
}
let activeLesson = lessons[0];

function renderInlineCode(element, text) {
  const parts = text.split(/`([^`]+)`/g);
  element.replaceChildren(...parts.map((part, index) => {
    if (index % 2 === 0) return document.createTextNode(part);
    const code = document.createElement("code");
    code.textContent = part;
    return code;
  }));
}
const chapterLinks = chapters.map((chapter) => {
  const link = document.createElement("a");
  link.href = "#" + chapter.first;
  link.textContent = chapter.title;
  byId("chapters").append(link);
  return link;
});
const links = lessons.map((lesson) => {
  const link = document.createElement("a");
  link.href = "#" + lesson.id;
  link.textContent = lesson.label;
  byId("lessons").append(link);
  return link;
});
const journeyMap = byId("journey-map");
const actItems = chapters.map((chapter, index) => {
  const start = lessons.findIndex(({ id }) => id === chapter.first);
  const next = chapters[index + 1];
  const end = next ? lessons.findIndex(({ id }) => id === next.first) : lessons.length;
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + chapter.first;
  link.textContent = chapter.title;
  const detail = document.createElement("span");
  detail.textContent = chapter.place + " · " + chapter.artifact;
  const progress = document.createElement("small");
  progress.className = "act-progress";
  item.append(link, detail, progress);
  item.dataset.start = String(start);
  item.dataset.end = String(end);
  journeyMap.append(item);
  return { item, link, progress, start, end };
});
byId("epilogue-text").textContent = journey.finale;
const progressBar = byId("progress-bar");
progressBar.parentElement.setAttribute("aria-valuemax", String(lessons.length));

function updateProgress() {
  const done = completed.size;
  const total = lessons.length;
  byId("course-progress").textContent = done + " / " + total;
  progressBar.style.width = (100 * done / total) + "%";
  progressBar.parentElement.setAttribute("aria-valuenow", String(done));
  links.forEach((link, index) => link.classList.toggle("complete", completed.has(lessons[index].id)));
  actItems.forEach(({ item, link, progress, start, end }) => {
    const actDone = lessons.slice(start, end).filter(({ id }) => completed.has(id)).length;
    const count = end - start;
    progress.textContent = actDone + " / " + count + " уроков";
    item.classList.toggle("complete", actDone === count);
    if (start <= lessons.indexOf(activeLesson) && lessons.indexOf(activeLesson) < end) {
      item.classList.add("current");
      link.setAttribute("aria-current", "true");
    } else {
      item.classList.remove("current");
      link.removeAttribute("aria-current");
    }
  });
  chapterLinks.forEach((link, index) => link.classList.toggle("complete", actItems[index].item.classList.contains("complete")));
  const isComplete = completed.has(activeLesson.id);
  const button = byId("complete-lesson");
  button.textContent = isComplete ? "Урок пройден · отменить отметку" : "Отметить урок пройденным";
  button.classList.toggle("complete", isComplete);
  button.setAttribute("aria-pressed", String(isComplete));
  byId("epilogue").hidden = done !== total;
  const firstIncomplete = lessons.find(({ id }) => !completed.has(id));
  const continueLink = byId("continue-lesson");
  continueLink.hidden = false;
  continueLink.href = "#" + (firstIncomplete?.id ?? "functions");
  continueLink.textContent = !firstIncomplete ? "Вернуться к началу"
    : done === 0 ? "Начать с первой функции" : "Продолжить с урока «" + firstIncomplete.label + "»";
}

function showLesson() {
  const lesson = lessons.find(({ id }) => "#" + id === location.hash) ?? lessons[0];
  activeLesson = lesson;
  const current = lessons.indexOf(lesson);
  const chapterIndex = chapters.findLastIndex(({ first }) =>
    lessons.findIndex(({ id }) => id === first) <= current
  );
  const chapter = chapters[chapterIndex];
  const start = lessons.findIndex(({ id }) => id === chapters[chapterIndex].first);
  const next = chapters[chapterIndex + 1];
  const end = next ? lessons.findIndex(({ id }) => id === next.first) : lessons.length;
  byId("journey-mission").textContent = chapter.note;
  byId("chapter-description").textContent = chapter.description;
  byId("act-place").textContent = chapter.place;
  byId("act-artifact").textContent = chapter.artifact;
  byId("act-milestone").textContent = chapter.milestone;
  chapterLinks.forEach((link, index) => {
    if (index === chapterIndex) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  const nextLink = byId("next-lesson");
  const nextLesson = lessons[current + 1];
  nextLink.hidden = !nextLesson;
  if (nextLesson) nextLink.href = "#" + nextLesson.id;
  links.forEach((link, index) => {
    link.hidden = index < start || index >= end;
    if (lessons[index] === lesson) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const prerequisite = byId("prerequisite");
  prerequisite.parentElement.hidden = !lesson.prerequisite;
  if (lesson.prerequisite) {
    const previous = lessons.find(({ id }) => id === lesson.prerequisite);
    prerequisite.href = "#" + previous.id;
    prerequisite.textContent = "Перед этим уроком: " + previous.label;
  }
  for (const key of ["title", "diagram", "solution"]) {
    byId(key).textContent = lesson[key] ?? "";
  }
  const story = Array.isArray(lesson.story) ? lesson.story : [lesson.story ?? ""];
  byId("story").replaceChildren(...story.map((text) => {
    const paragraph = document.createElement("p");
    renderInlineCode(paragraph, text);
    return paragraph;
  }));
  byId("diagram").hidden = !lesson.diagram;
  const projectFiles = byId("project-files");
  projectFiles.parentElement.hidden = !lesson.projectFiles;
  if (lesson.projectFiles) projectFiles.href = lesson.projectFiles;
  renderInlineCode(byId("exercise"), lesson.exercise);
  renderInlineCode(byId("hint"), lesson.hint);
  for (const key of ["explanation", "category"]) {
    const section = byId(key);
    const paragraphs = lesson[key] ?? [];
    section.parentElement.hidden = paragraphs.length === 0;
    section.replaceChildren(...paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      renderInlineCode(paragraph, text);
      return paragraph;
    }));
  }
  const solutionExplanation = byId("solution-explanation");
  solutionExplanation.hidden = !lesson.solutionExplanation;
  renderInlineCode(solutionExplanation, lesson.solutionExplanation ?? "");
  const reading = byId("reading");
  reading.parentElement.hidden = !lesson.reading;
  if (lesson.reading) reading.href = lesson.reading;
  else reading.removeAttribute("href");
  document.querySelectorAll("article details").forEach((panel) => { panel.open = false; });
  const snippet = "#code=" + encodeURIComponent(lesson.code);
  const publicProject = lesson.publicEditorProject ? "&project=" + encodeURIComponent(lesson.publicEditorProject) : "";
  const publicEditor = "https://live.lean-lang.org/" + snippet + publicProject;
  const courseEditor = location.origin === "http://127.0.0.1:8000"
    ? "http://127.0.0.1:8001/"
    : location.hostname === "lean4cats.michelada.uno" ? "/editor" : null;
  const localProject = lesson.editorProject ? "&project=" + encodeURIComponent(lesson.editorProject) : "";
  const editor = courseEditor ? courseEditor + "?theme=light" + snippet + localProject : publicEditor;
  byId("external").href = editor;
  const fallback = byId("public-editor");
  fallback.hidden = !courseEditor;
  fallback.href = publicEditor;
  const frame = byId("lean");
  const nextFrame = frame.cloneNode();
  nextFrame.src = editor;
  frame.replaceWith(nextFrame);
  updateProgress();
}
renderCourseMap(lessons);
byId("complete-lesson").addEventListener("click", () => {
  if (completed.has(activeLesson.id)) completed.delete(activeLesson.id);
  else completed.add(activeLesson.id);
  localStorage.setItem(progressKey, JSON.stringify([...completed]));
  updateProgress();
});
window.addEventListener("hashchange", showLesson);
showLesson();
