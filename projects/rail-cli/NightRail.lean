namespace NightRail

def ticketMessage (args : List String) : Except String String :=
  match args with
  | [wagon] =>
    match wagon.toNat? with
    | some n => .ok s!"Вагон {n}"
    | none => .error "Нужен номер вагона"
  | _ => .error "Использование: night-rail НОМЕР"

end NightRail
