# Rules and guidelines for JavaScript projects

- prefer writing .ts files to .js files! use typescript whenever possible.
- prefer pnpm to npm for managing packages.
- node.js has good typescript type stripping support. prefer directly running the typescript file, rather than trying to run the transpiled version.
- avoid Node's sync methods like execSync. prefer async methods, and prefer promise based methods. avoid blocking calls when possible.

# build concerns

- use `oxfmt` for formatting
- use `tsdown` to emit typescript, but use typescript with noEmit, allowImportingTsExtensions, and isolatedDeclarations to type-check.

# "main" entry point for modules

- anytime there is a foo.main.js, in the corresponding foo.js file, check to see if we are the main module; if we are, do a dynamic import of foo.main.js and run that main. make these files executable, add the shebang at the top if needed.
- when checking if a file is the "main" import, always resolve the `process.argv[1]` link with realpath. use `then` to allow execution to continue. otherwise if this module is loaded NOT as the main module, loading will block on this check to finish.

# cli

- if there is a simple CLI interface that a file can expose for itself to exercise some or all of the file, check if the file is the main module then run the file if so.
- use gunshi@beta npm package for more complex CLI.
