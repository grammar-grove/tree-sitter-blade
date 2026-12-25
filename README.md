# tree-sitter-blade

[![CI](https://github.com/grammar-grove/tree-sitter-blade/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-blade/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Laravel Blade, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [EmranMR/tree-sitter-blade](https://github.com/EmranMR/tree-sitter-blade) and detached from its fork network. Upstream changes are
merged in by hand; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## Known limitations

- An element opened in one branch of a directive and closed in another (`@if($a) <a> @endif ... @if($a) </a> @endif`)
  is an error: only running the template pairs the tags.
- An element whose end tag HTML lets a page leave out, as `<p>` or `<li>`, ends at `@endif`, `@else`, `@endforeach` and
  the like when no end tag of its own follows. If neither the next element of its kind nor the end of the element
  around it is within 8192 characters, it is taken to have one, and leaving it out is an error. Other elements need
  their end tags inside the block.
- A `<` directly before a letter, `{`, `@` or a quote in HTML text is read as a tag, as in tree-sitter-html.
- `<{{ $tag }}>` and `</{{ $tag }}>` are separate nodes, not an element with children: the name is known at run time.
- Telling a custom `Blade::if()` directive from an inline one takes a look ahead for its `@end…`, so a file with
  thousands of custom directives parses in quadratic time.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
`grammar/html.js` and the HTML part of the scanner come from
[tree-sitter-html](https://github.com/tree-sitter/tree-sitter-html), and the PHP tag rules from
[tree-sitter-php](https://github.com/tree-sitter/tree-sitter-php), both MIT.
