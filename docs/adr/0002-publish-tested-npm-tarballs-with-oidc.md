# Publish tested npm tarballs with OIDC

GitHub Release publication starts the npm release. A job without publishing credentials builds the packages, runs the test suite, and checks that the packed entry points load with the locked dependencies. Dedicated jobs publish those same tarballs using npm Trusted Publishing and short-lived OIDC credentials. This keeps package builds outside the publishing jobs and lets maintainers release from GitHub without a separate npm approval.

## Rollout

Configure the `npm-publish` GitHub environment to allow only release tags. Protect release tag creation and updates so only authorized release maintainers can point them at reviewed commits.

Register a GitHub Actions [Trusted Publisher](https://docs.npmjs.com/trusted-publishers/) in the npm settings of each package:

- `nestjs-firebase`
- `nestjs-graphql-relay`
- `nestjs-slack-webhook`
- `nestjs-zendesk`

For each registration, use owner `g59`, repository `nestjs-plugins`, workflow filename `npm-publish-packages.yml`, and environment `npm-publish`. Enable direct publishing and leave the separate dist-tag permission disabled. A new registration expires if its package does not publish successfully within two days. Confirm that all public workspaces have published through OIDC before disabling token-based publishing and revoking the previous automation token. Register future public workspaces individually before their first release through this workflow.

GitHub and npm publish independently. If an npm release partially fails, check the published versions and rerun the failed package jobs. GitHub prereleases use the npm `next` tag.
