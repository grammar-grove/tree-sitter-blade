; `@yield` and `@component` name what is pulled into the template, so both are module references:
; `tree-sitter tags` users get no section or component reference kind.

; The parameter text is matched so that only a lone string names something: the
; name in `@include('partials.' . $name)` is not known.
((section
  . [(directive) (directive_start)]
  . (parameter (string_content) @name)) @definition.section
  (#match? @definition.section "^@section[ \t]*[(][ \t\r\n]*('[^']*'|\"[^\"]*\")[ \t\r\n]*[,)]"))

; `@doc` only serves the directive predicate, and `#strip!` leaves it empty.
((directive) @doc
  . (parameter (string_content) @name) @reference.module
  (#eq? @doc "@yield")
  (#strip! @doc "@yield")
  (#match? @reference.module "^('[^']*'|\"[^\"]*\")[ \t\r\n]*(,|$)"))

([(directive) (directive_start)] @doc
  . (parameter (string_content) @name) @reference.module
  (#eq? @doc "@component")
  (#strip! @doc "@component")
  (#match? @reference.module "^('[^']*'|\"[^\"]*\")[ \t\r\n]*(,|$)"))
