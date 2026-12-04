# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [12.4.2](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.4.1...v12.4.2) (2026-12-04)


### Bug Fixes

* **deps:** hold mysql2 at 3.24.4 and drop overrides that match nothing ([2097eb0](https://github.com/mojaloop/als-oracle-pathfinder/commit/2097eb032fe72454c65e99cab5bc6eb33a77c31d)), closes [mojaloop/database-lib#205](https://github.com/mojaloop/database-lib/issues/205)


### Chore

* point the startingProcess hold at mojaloop/project[#4604](https://github.com/mojaloop/als-oracle-pathfinder/issues/4604) step 4 ([14f069c](https://github.com/mojaloop/als-oracle-pathfinder/commit/14f069c6fdf370c54f836d5590c30b03584fcff0)), closes [mojaloop/project#4605](https://github.com/mojaloop/project/issues/4605) [#4605](https://github.com/mojaloop/als-oracle-pathfinder/issues/4605)
* **security:** drop exceptions that no longer match and spell out npm-check-updates ([267641b](https://github.com/mojaloop/als-oracle-pathfinder/commit/267641b225c4cafcb42817494c0a7250b9dfeed4))
* update dependencies and apply security patches ([7c6f1d5](https://github.com/mojaloop/als-oracle-pathfinder/commit/7c6f1d57309d6f440a321ee55c87bed6a63c7b93))
* update dependencies, apply security patches and move to Node 26 ([4dced3a](https://github.com/mojaloop/als-oracle-pathfinder/commit/4dced3a71fe25477e0cc7f90ef1654214501ff32)), closes [mojaloop/project#4605](https://github.com/mojaloop/project/issues/4605)

### [12.4.1](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.4.0...v12.4.1) (2026-09-22)


### Bug Fixes

* keep the @eslint/plugin-kit and yargs-parser overrides at their current versions ([80755f9](https://github.com/mojaloop/als-oracle-pathfinder/commit/80755f9fb3bcaf7a1d4145b816d480c846ef55d6))


### Chore

* update dependencies and apply security patches ([12d408e](https://github.com/mojaloop/als-oracle-pathfinder/commit/12d408eb3486401764ee0b52c7ed999d4a01b6fa))

## [12.4.0](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.5...v12.4.0) (2026-09-12)


### Features

* migrate to OpenAPI 3.0.3 and openapi-backend [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([91de722](https://github.com/mojaloop/als-oracle-pathfinder/commit/91de72226d50ed9f5517530edec326957356b1d5))


### Bug Fixes

* assert every declared operation has a registered handler [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([6d8d0e5](https://github.com/mojaloop/als-oracle-pathfinder/commit/6d8d0e514be91ef29636041c9ee0591b7a2e9f99))
* clear SonarCloud Dockerfile findings on the build-deps layer [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([53825ca](https://github.com/mojaloop/als-oracle-pathfinder/commit/53825ca5ca0d8556a1c036e3247d2388dfd9a337))
* declare the licences the license gate reports as undetermined [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([6fe8074](https://github.com/mojaloop/als-oracle-pathfinder/commit/6fe80743a79f482bda64b786603b613f106a42c4))
* name the apk virtual package so S7018 sees a sorted list [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([13a46d5](https://github.com/mojaloop/als-oracle-pathfinder/commit/13a46d577d545486b0dbe06c516714cafc535135))
* scope the minimatch override so the release job can run ([a4c4a58](https://github.com/mojaloop/als-oracle-pathfinder/commit/a4c4a58a6298d6473917c4d3e851277747866c2d))
* upgrade CI orb to 2.1.3 and skip lifecycle scripts in docker build [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([7cfce0b](https://github.com/mojaloop/als-oracle-pathfinder/commit/7cfce0b39ae8fc3cf22e9a9dcf6b2e382a7235ff))


### Documentation

* record the ERROR_HANDLING_AJV_JOI_PARITY setting [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([8a87ef2](https://github.com/mojaloop/als-oracle-pathfinder/commit/8a87ef2d31592928ad0a48054828b2b0d0cd73c0))


### Chore

* add private:true to prevent npm publish ([#4384](https://github.com/mojaloop/als-oracle-pathfinder/issues/4384)) ([437844d](https://github.com/mojaloop/als-oracle-pathfinder/commit/437844ddb2b050f872cd6d77fb8a5bd39622d03d))
* adopt central-services-error-handling 13.2.0 [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([4d9e1f3](https://github.com/mojaloop/als-oracle-pathfinder/commit/4d9e1f3eeb9667a5f2a83cfdff32313da2f5a7c5)), closes [mojaloop/central-services-error-handling#216](https://github.com/mojaloop/central-services-error-handling/issues/216)
* clear grype/audit findings and refresh dependencies [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([aaead0f](https://github.com/mojaloop/als-oracle-pathfinder/commit/aaead0f600f556e817ea7cea556acd01c9604afd))
* declare OpenAPI 3.1.0 and update mysql2 [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([51f46bc](https://github.com/mojaloop/als-oracle-pathfinder/commit/51f46bc5c6ec052102cb1a80e1433ce42ab36ab9))
* declare OpenAPI 3.2.0 in the API document [mojaloop/[#4479](https://github.com/mojaloop/als-oracle-pathfinder/issues/4479)] ([f5d9f10](https://github.com/mojaloop/als-oracle-pathfinder/commit/f5d9f10f9fbcc69d660220b414189104c19c6e72))
* update dependencies and fix vulnerabilities ([656b0fe](https://github.com/mojaloop/als-oracle-pathfinder/commit/656b0fee6758b55c1027fcdff26def35096fbf60))
* update knex 3.2.3 to 3.2.4 ([232754d](https://github.com/mojaloop/als-oracle-pathfinder/commit/232754db476c6cb254aa9aaa1fbe295b631f3cea))
* update node 22.22.1, orb 1.1.19, fix npm audit overrides ([0723cda](https://github.com/mojaloop/als-oracle-pathfinder/commit/0723cdad2e8d0e780824bbbda09ed948f52c9480))

### [12.3.5](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.4...v12.3.5) (2026-02-23)


### Bug Fixes

* remove minimatch override, add fast-xml-parser 5.3.6, clean up audit-ci/grype ([9e8e3f4](https://github.com/mojaloop/als-oracle-pathfinder/commit/9e8e3f4f63d22d37e6c08db83cc0e869310e2a8b))


### Chore

* **sbom:** update sbom [skip ci] ([d9e3398](https://github.com/mojaloop/als-oracle-pathfinder/commit/d9e3398a9e4542fc72de83e7af390fcbf5e15d7d))
* update dependencies and apply security patches ([c2b7fac](https://github.com/mojaloop/als-oracle-pathfinder/commit/c2b7fac66335949d0b87db14a69af30ece4fbcde))
* update Dockerfile NODE_VERSION to 22.22.0-alpine3.23 ([0777727](https://github.com/mojaloop/als-oracle-pathfinder/commit/0777727c845836002ce14f67041b8137e5608095))

### [12.3.4](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.3...v12.3.4) (2026-01-15)


### Chore

* fix vuls ([f61b925](https://github.com/mojaloop/als-oracle-pathfinder/commit/f61b925340f68d0572d58ea830d2fbeba309a6d0))
* fix vuls ([0513634](https://github.com/mojaloop/als-oracle-pathfinder/commit/0513634446211e97ab1a1acb385b5c4cc442b320))
* fix vuls ([31e425e](https://github.com/mojaloop/als-oracle-pathfinder/commit/31e425e624f0faeb2511abcddd20fcc955318d30))
* update orb,node ver and deps ([50eab0f](https://github.com/mojaloop/als-oracle-pathfinder/commit/50eab0f76ca2607675f90e233c642fc876d15367))

### [12.3.3](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.2...v12.3.3) (2025-12-17)


### Chore

* fix vuls ([b9052b6](https://github.com/mojaloop/als-oracle-pathfinder/commit/b9052b624113bd00e4f427287d1e20b298bd7e42))
* ignore glob, update deps ([8c4d192](https://github.com/mojaloop/als-oracle-pathfinder/commit/8c4d1924a296430e5b0e4ea3d9c9b3df8ed68f75))
* **sbom:** update sbom [skip ci] ([692ba6e](https://github.com/mojaloop/als-oracle-pathfinder/commit/692ba6e2b7dfe31623147b2f265f8202ef6800e7))

### [12.3.2](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.1...v12.3.2) (2025-10-16)


### Chore

* add grype comments ([efba0f5](https://github.com/mojaloop/als-oracle-pathfinder/commit/efba0f520644d4719012a61eddcfe0a40328b1be))
* add grype ignore include aliases property ([5c20ebc](https://github.com/mojaloop/als-oracle-pathfinder/commit/5c20ebc6881980eb983a5652aa8124c5e03025b7))
* comprehensive security fixes for PI28 ([dbca93c](https://github.com/mojaloop/als-oracle-pathfinder/commit/dbca93c29f2ad105f1a11cb7ee93c275abc7991c))
* **sbom:** update sbom [skip ci] ([a9bfc14](https://github.com/mojaloop/als-oracle-pathfinder/commit/a9bfc14dd4f93fd7d8385dc48047d16a7a78cc53))
* update Docker image and node ver ([5d5f968](https://github.com/mojaloop/als-oracle-pathfinder/commit/5d5f968f14a78c08a36cdd8b0922305271d05aed))
* update orb ver, deps ([58caa3e](https://github.com/mojaloop/als-oracle-pathfinder/commit/58caa3eb00e94263f1e715bffd47c1e2a1075581))

### [12.3.1](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.3.0...v12.3.1) (2025-07-25)


### Chore

* fix vul and update deps ([1f99ff9](https://github.com/mojaloop/als-oracle-pathfinder/commit/1f99ff9ea60567a46583b2755984121ed890841f))
* **sbom:** update sbom [skip ci] ([20aac75](https://github.com/mojaloop/als-oracle-pathfinder/commit/20aac75bcbfef0405ad18eea0ec483b74070d173))

## [12.3.0](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.2.0...v12.3.0) (2025-07-16)


### Features

* add initial-sbom ([36caba0](https://github.com/mojaloop/als-oracle-pathfinder/commit/36caba09f5890f4cb6863c67f3fbc0c7b92f5378))

## [12.2.0](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.1.3...v12.2.0) (2025-05-29)


### Features

* bump up node to v22.15.0 ([d791265](https://github.com/mojaloop/als-oracle-pathfinder/commit/d7912650c7d1a7fcd3bf3b58105bbfb884b57afe))
* bump up node to v22.15.0 ([8d846b0](https://github.com/mojaloop/als-oracle-pathfinder/commit/8d846b03cf012652aff229996224c4ecefb3049c))
* bump up node to v22.15.0 ([0d21a20](https://github.com/mojaloop/als-oracle-pathfinder/commit/0d21a20934096f356d2353f59ef9c8a6a947bb3f))
* bump up node to v22.15.0 ([fbad320](https://github.com/mojaloop/als-oracle-pathfinder/commit/fbad3202bf5d8b50b898ec6e71db98fd23d27af7))
* bump up node to v22.15.0 ([b2e12a5](https://github.com/mojaloop/als-oracle-pathfinder/commit/b2e12a5d5a2302742df505f3344e6f06e6d63941))


### Bug Fixes

* new orb version to fix docker issue ([d165e4c](https://github.com/mojaloop/als-oracle-pathfinder/commit/d165e4c5ca3d4058c2ae580e052619aecb3cad64))
* remove unused mysql-client from Dockerfile ([a4ed038](https://github.com/mojaloop/als-oracle-pathfinder/commit/a4ed0389116e563ef8c252ecd45b2a3db1cf55e8))
* remove unused mysql-client from Dockerfile ([af5b37f](https://github.com/mojaloop/als-oracle-pathfinder/commit/af5b37f8db6a988a990acd7f432281e520e51f08))

### [12.1.3](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.1.2...v12.1.3) (2025-02-24)


### Chore

* maintenance updates ([16b0d26](https://github.com/mojaloop/als-oracle-pathfinder/commit/16b0d26d70d056a6cb36941106b603f3ec8a879a))

### [12.1.2](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.1.1...v12.1.2) (2025-01-27)


### Chore

* fix vulnerabilities ([d9c2793](https://github.com/mojaloop/als-oracle-pathfinder/commit/d9c27937bb9abe653bda55f4758360446f83f2d6))
* keep circleci config ([60ab1d4](https://github.com/mojaloop/als-oracle-pathfinder/commit/60ab1d47e9a186a03252a2a0ed6ce94f054f4f93))
* maintenance updates ([24fd524](https://github.com/mojaloop/als-oracle-pathfinder/commit/24fd5240b5d6bb88660386830730694122381862))

### [12.1.1](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.1.0...v12.1.1) (2025-01-09)


### Chore

* clean overrides package.json section ([d71b9d1](https://github.com/mojaloop/als-oracle-pathfinder/commit/d71b9d112c1619f5559cba2217fff27831e4be36))
* fix vulnerabilities, update deps ([5f5ae37](https://github.com/mojaloop/als-oracle-pathfinder/commit/5f5ae3702fdbc7e193de2332be3f81491f4715a0))

## [12.1.0](https://github.com/mojaloop/als-oracle-pathfinder/compare/v12.1.0-snapshot.2...v12.1.0) (2023-12-20)

## [12.0.0](https://github.com/mojaloop/als-oracle-pathfinder/compare/v11.0.4...v12.0.0) (2022-07-20)


### ⚠ BREAKING CHANGES

* upgrade ci, image, packages, audit (#72)

### Features

* upgrade ci, image, packages, audit ([#72](https://github.com/mojaloop/als-oracle-pathfinder/issues/72)) ([d7e9ef5](https://github.com/mojaloop/als-oracle-pathfinder/commit/d7e9ef5c2db974ca56dd36a7ee236545c61e3b5b))

### [11.0.4](https://github.com/mojaloop/als-oracle-pathfinder/compare/v11.0.3...v11.0.4) (2021-11-01)

### [11.0.3](https://github.com/mojaloop/als-oracle-pathfinder/compare/v11.0.2...v11.0.3) (2021-11-01)


### Bug Fixes

* init and startup issues ([80da855](https://github.com/mojaloop/als-oracle-pathfinder/commit/80da8550f90b7925173a558e57ef8a56d2dfd9b1))
* init and startup issues ([e31624d](https://github.com/mojaloop/als-oracle-pathfinder/commit/e31624dcd29d7f6da87a185a4c0cf063cc0ab9cf))
