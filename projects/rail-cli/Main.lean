import NightRail

def main (args : List String) : IO UInt32 := do
  match NightRail.ticketMessage args with
  | .ok ticket =>
    IO.println ticket
    return 0
  | .error message =>
    IO.eprintln message
    return 1
