import NightRail

private def check (args : List String) (expected : Except String String) : IO Unit := do
  let isExpected := match NightRail.ticketMessage args, expected with
    | .ok actual, .ok text => actual == text
    | .error actual, .error text => actual == text
    | _, _ => false
  unless isExpected do
    throw (IO.userError s!"Проверка не прошла для {args}")

def main : IO Unit := do
  check ["12"] (.ok "Вагон 12")
  check ["Пончик"] (.error "Нужен номер вагона")
  check [] (.error "Использование: night-rail НОМЕР")
  IO.println "Проверки CLI пройдены"
