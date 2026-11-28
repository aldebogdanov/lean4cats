# Lean4Web для lean4cats

Патч оформляет светлую тему Monaco в палитре Irij и задаёт Inter для интерфейса и JetBrains Mono для ввода кода. Он подготовлен для Lean4Web на коммите `6e10386825b47d493befa6bce6bc16bf0af9aad2`.

```sh
git clone https://github.com/leanprover-community/lean4web.git
git -C lean4web checkout 6e10386825b47d493befa6bce6bc16bf0af9aad2
git -C lean4web apply /absolute/path/to/lean4cats/editor/irij-theme.patch
cd lean4web
CYPRESS_INSTALL_BINARY=0 npm ci
npm run build:client
```

При запуске сервера для первых шести уроков достаточно проекта Stable из Lean4Web. Его lakefile не объявляет зависимость от Mathlib. Сервер запускает `lake serve` при подключении редактора. Порядок настройки сервера и Bubblewrap описан в [документации Lean4Web](https://github.com/leanprover-community/lean4web/blob/main/doc/Installation.md).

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
