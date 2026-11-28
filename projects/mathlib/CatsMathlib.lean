import Mathlib.CategoryTheory.Functor.Basic

open CategoryTheory

universe u v u' v'
variable {C : Type u} {D : Type u'} [Category.{v} C] [Category.{v'} D]

example (F : C ⥤ D) {X Y Z : C} (f : X ⟶ Y) (g : Y ⟶ Z) :
    F.map (f ≫ g) = F.map f ≫ F.map g := by
  exact F.map_comp f g
