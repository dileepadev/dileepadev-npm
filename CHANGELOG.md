# Changelog

All notable changes to this project are documented in this file.

Changes are organized into the following categories:

- **Added:** New features or functionality introduced to the project.
- **Changed:** Modifications to existing functionality that do not add new features.
- **Fixed:** Bug fixes that resolve issues or correct unintended behavior.
- **Removed:** Features or components that have been removed from the project.

## [Unreleased]

- Changes for the next release are available in development branches.

## [v0.1.1] - 2026-12-31

### Changed - v0.1.1

- Update the profile description and tagline to match [dileepa.dev](https://dileepa.dev)
- Update the development dependencies with known vulnerabilities. The published package has no dependencies

### Fixed - v0.1.1

- Correct the package name in the README: the install, import and `npx` examples used `dileepadev-npm`, which is not a published package
- Check in the tests that `getVersion()` matches `package.json`

## [v0.1.0] - 2026-02-21

### Added - v0.1.0

- Add `README.md` with project overview and documentation
- Add community standards files (`CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `BRANCH_NAMING_GUIDELINES.md`, `COMMIT_MESSAGE_GUIDELINES.md`, `PULL_REQUEST_GUIDELINES.md`, `VERSIONING.md`, `TODO.md`, `CHANGELOG.md`)
- Add `commit.prompt.md` and `copilot-instructions.md` under `.github/`
- Add TypeScript and ESM support with `tsconfig.json`
- Add profile exports and basic CLI commands (`src/main.ts`, `bin/index.ts`)
- Add Vitest and example tests (`tests/main.test.ts`, `vitest.config.ts`)
- Add GitHub Actions publish workflow (`.github/workflows/publish.yml`)

<!-- e.g., -->
<!-- Unreleased -->
<!-- v2.0.0 -->
<!-- v0.1.1 -->
<!-- v0.1.0 -->
<!-- v0.0.1 -->

[Unreleased]: https://github.com/dileepadev/dileepadev-npm/branches
[v0.1.0]: https://github.com/dileepadev/dileepadev-npm/releases/tag/v0.1.0
[v0.1.1]: https://github.com/dileepadev/dileepadev-npm/releases/tag/v0.1.1
