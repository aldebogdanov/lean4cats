# Практикум Lake

В каталоге проекта запусти:

```sh
lake build
lake exe night-rail 12
lake test
lake pack
```

Команда `lake exe night-rail 12` должна вывести «Вагон 12». Вызов `lake exe night-rail Пончик` печатает диагностику в stderr и возвращает 1. Добавь в Tests.lean ещё один пример с лишним аргументом и запусти `lake test` повторно. `lake pack` архивирует результаты сборки. Получатель с совместимым инструментарием может распаковать их через `lake unpack`.

NightRail.lean — библиотека. Main.lean импортирует библиотеку и служит точкой входа. Tests.lean — отдельная цель, подключённая через `testDriver`. Чтобы повторить сборку на другой машине, потребуются эти три файла, lakefile.toml и lean-toolchain.
