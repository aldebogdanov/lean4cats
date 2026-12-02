# Практикум Mathlib

Этот проект закрепляет Lean 4.28.1 и Mathlib v4.28.1. Из корня учебника выполни один раз:

```sh
cd projects/mathlib
lake update
lake exe cache get Mathlib.CategoryTheory.Functor.Basic
lake env lean CatsMathlib.lean
```

Последняя команда проверяет готовый пример с функтором. Затем сохрани заготовку урока как `LessonMathlib.lean` в этом же каталоге и открой её в редакторе Lean. Для проверки из терминала выполни `lake env lean LessonMathlib.lean` после заполнения `sorry`.

Для проверки внутри страницы используй [инструкцию локального Lean4Web](../../editor/README.md).
