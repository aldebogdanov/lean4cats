# Практикум Mathlib

Этот проект закрепляет Lean 4.28.1 и Mathlib v4.28.1. Из корня учебника выполни один раз. Переменная окружения отключает загрузку полного кеша при обновлении, чтобы следующая команда скачала только нужный модуль и его зависимости.

```sh
cd projects/mathlib
MATHLIB_NO_CACHE_ON_UPDATE=1 lake update
lake exe cache get Mathlib.CategoryTheory.Functor.Basic
lake env lean CatsMathlib.lean
```

В PowerShell замени строку с `lake update` на `$env:MATHLIB_NO_CACHE_ON_UPDATE = "1"; lake update`.

Последняя команда проверяет готовый пример с функтором. Затем сохрани заготовку урока как `LessonMathlib.lean` в этом же каталоге и открой её в редакторе Lean. Для проверки из терминала выполни `lake env lean LessonMathlib.lean` после заполнения `sorry`.

Для проверки внутри страницы используй [инструкцию локального Lean4Web](../../editor/README.md).
