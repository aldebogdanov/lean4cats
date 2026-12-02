# Локальный Lean4Web

Для [обычного запуска](../README.md#начать-первый-урок) достаточно открыть скачанный файл в редакторе Lean. Эта инструкция нужна, если хочешь редактировать файл и видеть цели внутри страницы учебника.

Понадобятся Git, Node.js 24 с npm и Lean 4.28.1 с Lake. Запусти учебник на `127.0.0.1:8000` по основному README. В другом терминале из корня `lean4cats` выполни:

```sh
course_dir="$PWD"
cd ..
git clone https://github.com/leanprover-community/lean4web.git
cd lean4web
git checkout 6e10386825b47d493befa6bce6bc16bf0af9aad2
git apply "$course_dir/editor/irij-theme.patch" "$course_dir/editor/local-server.patch"
CYPRESS_INSTALL_BINARY=0 npm ci
npm run build:client

mkdir -p LocalProjects/Lean4Cats
cp Projects/Stable/lakefile.toml Projects/Stable/Stable.lean LocalProjects/Lean4Cats/
cp "$course_dir/lean-toolchain" LocalProjects/Lean4Cats/
printf '%s\n' '{"name":"Lean 4.28.1 · lean4cats","default":true}' > LocalProjects/Lean4Cats/leanweb-config.json

PORT=8001 LEAN4CATS_LOCAL_PREVIEW=1 PROJECTS_BASE_PATH=LocalProjects NODE_ENV=development VITE_COLLAB=false node server/index.mjs
```

Открой [учебник с локальным редактором](http://127.0.0.1:8000/?editor=local#functions) и нажми **«Запустить Lean4Web»**. При смене урока встроенный редактор закрывается. Чтобы сохранить черновик, заранее скопируй код в свой файл.

Для урока Mathlib подготовь второй проект перед запуском Lean4Web. Выполни из корня `lean4web` в том же терминале:

```sh
mkdir -p LocalProjects/CatsMathlib
cp "$course_dir"/projects/mathlib/{lakefile.toml,lake-manifest.json,lean-toolchain,leanweb-config.json,CatsMathlib.lean} LocalProjects/CatsMathlib/
(cd LocalProjects/CatsMathlib && MATHLIB_NO_CACHE_ON_UPDATE=1 lake update && lake exe cache get Mathlib.CategoryTheory.Functor.Basic)
```

Если сервер уже запущен, перезапусти его после добавления проекта. Для редактора используй адрес `127.0.0.1:8001`. Патч локального запуска привязывает сервер к loopback и принимает WebSocket только с самого редактора.
