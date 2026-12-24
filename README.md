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
- A bare `<` in HTML text is an error, as in tree-sitter-html.
- A `<?php` block without its closing `?>` is an error.
- `<{{ $tag }}>` and `</{{ $tag }}>` are separate nodes, not an element with children: the name is known at run time.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
`grammar/html.js` and the HTML part of the scanner come from
[tree-sitter-html](https://github.com/tree-sitter/tree-sitter-html), and the PHP tag rules from
[tree-sitter-php](https://github.com/tree-sitter/tree-sitter-php), both MIT.
