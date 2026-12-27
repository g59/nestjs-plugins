# Publish tested npm tarballs with OIDC

GitHub Release publication starts the npm release. A job without publishing credentials builds the packages, runs the test suite, and checks that the packed entry points load with the locked dependencies. Dedicated jobs publish those same tarballs using npm Trusted Publishing and short-lived OIDC credentials. This keeps package builds outside the publishing jobs and lets maintainers release from GitHub without a separate npm approval.

Configure the `npm-publish` GitHub environment to allow only release tags. Protect release tag creation and updates so only authorized release maintainers can point them at reviewed commits. Register `npm-publish-packages.yml` and the `npm-publish` environment as a Trusted Publisher for each public workspace. Enable direct publishing and leave the separate dist-tag permission disabled. After verifying OIDC on a release, disable token-based publishing and revoke the previous automation token.

GitHub and npm publish independently. If an npm release partially fails, check the published versions and rerun the failed package jobs. GitHub prereleases use the npm `next` tag.
