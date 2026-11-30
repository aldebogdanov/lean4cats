# Lean4Web для lean4cats

Патч оформляет светлую тему Monaco в палитре Irij, задаёт Inter для интерфейса и JetBrains Mono для кода и добавляет повторное подключение языкового сервера. Он подготовлен для Lean4Web на коммите `6e10386825b47d493befa6bce6bc16bf0af9aad2`.

```sh
git clone https://github.com/leanprover-community/lean4web.git
git -C lean4web checkout 6e10386825b47d493befa6bce6bc16bf0af9aad2
git -C lean4web apply /absolute/path/to/lean4cats/editor/irij-theme.patch
cd lean4web
CYPRESS_INSTALL_BINARY=0 npm ci
npm run build:client
```

При запуске сервера для уроков без Mathlib достаточно проекта Stable из Lean4Web. Его lakefile не объявляет зависимость от Mathlib. Сервер запускает `lake serve` при подключении редактора. Порядок настройки сервера и Bubblewrap описан в [документации Lean4Web](https://github.com/leanprover-community/lean4web/blob/main/doc/Installation.md).

## Локальный редактор с проверкой

Курс на http://127.0.0.1:8000/ открывает локальный редактор на порту 8001. После сборки клиента примените патч локального сервера и создайте проект без Mathlib. Для запуска нужны `lean` и `lake` из Lean 4.28.1 в PATH.

```sh
git apply /absolute/path/to/lean4cats/editor/local-server.patch
mkdir -p LocalProjects/Lean4Cats
cp Projects/Stable/lakefile.toml Projects/Stable/Stable.lean LocalProjects/Lean4Cats/
printf '%s\n' 'leanprover/lean4:v4.28.1' > LocalProjects/Lean4Cats/lean-toolchain
printf '%s\n' '{"name":"Lean 4.28.1 · lean4cats","default":true}' > LocalProjects/Lean4Cats/leanweb-config.json
PORT=8001 LEAN4CATS_LOCAL_PREVIEW=1 PROJECTS_BASE_PATH=LocalProjects NODE_ENV=development VITE_COLLAB=false node server/index.mjs
```

Режим предпросмотра принимает соединения только на loopback, а браузерный WebSocket — с origin самого редактора. Для внешнего развёртывания используйте режим с Bubblewrap из документации Lean4Web.

После закрытия WebSocket редактор сохраняет документ в Monaco. Клиент запускает новый сеанс Lean при возвращении к вкладке, восстановлении сети или взаимодействии с редактором. На панели редактора появляется кнопка «Переподключить Lean». Для этой возможности нужно пересобрать клиент с обновлённым `irij-theme.patch`.

## Редактор на reposado

Курс на `lean4cats.michelada.uno` открывает сборку Lean4Web через `/editor`. Caddy
передаёт запросы к редактору на локальный сокет systemd. Веб-сервер и воркеры Lean
запускаются в отдельных сетевых пространствах имён, а Bubblewrap монтирует
проекты и библиотеки только для чтения.

Релиз лежит в `/var/lib/lean4cats/releases/<release>/editor`. Сервис читает его
через симлинк `/var/lib/lean4cats/current`. Сборка редактора использует тот же
коммит Lean4Web, что и локальный режим. В чистом чекауте примените
`irij-theme.patch` и `reposado/server.patch`, соберите клиент и поместите в
релиз `client/dist` и каталог `server`. Установите зависимости веб-сервера
через `npm ci --omit=dev` по lock-файлу из `reposado/` в корне релиза редактора.
Поместите `reposado/bubblewrap.sh` с правом на исполнение в каталог `server`,
затем сгенерируйте фильтр командой
`python3 build-sandbox-filter.py /path/to/editor/server/sandbox.bpf`.

В `Projects` редактору нужны `Lean4Cats` и `CatsMathlib` на Lean 4.28.1.
Первый использует стандартную библиотеку. Для второго возьмите lakefile и
manifest из `projects/mathlib` и заранее загрузите кеш Mathlib.
В каждом каталоге нужны `lean-toolchain` и `leanweb-config.json`, в котором
указано имя для меню, а для `Lean4Cats` задано `"default": true`.
Сохраните значения `LEAN_PATH` и `LEAN_SRC_PATH` из `lake env env` проекта
`CatsMathlib` в файлы `lean-path` и `lean-src-path` без имён переменных.
Замените в них абсолютные префиксы проекта и toolchain на `/CatsMathlib` и
`/lean` соответственно. Воркеры читают готовые `.olean` из этих путей.
Конфигурация сервиса и ограничения ресурсов находятся в репозитории
`servers`, в модуле `reposado/lean4cats.nix`.
