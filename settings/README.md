# settings/

GitHub's settings, as files. Change a line here, and a program sets it on GitHub. What has only a button there, an owner clicks.

![On the left the files of settings/ in five groups: patterns, guards, clicks, updates and a public key. In the middle who makes it so: the workflows people.yml and settings.yml, an owner by hand, and Pave. On the right where it shows on GitHub. What stands under clicks waits for an owner, and settings.yml checks every hour what GitHub shows to a program.](../docs/drawings/settings.png)

*Its source is [settings.drawio](../docs/drawings/settings.drawio), and [this is how to change it](https://pavedroads.github.io/company-handbook/do/change-a-drawing/).*

**For whom:** whoever looks after our organisation on GitHub, and everybody who wonders why GitHub lets them do something or not.

## Which file is for what

The groups go by **who makes it so on GitHub**, because that tells you what happens after your merge. The last column says where you see it there. The pages under "Settings" open for owners only.

### Patterns: how each repository and each board is made

The workflow [`people.yml`](../.github/workflows/people.yml) makes them this way. In a repository it also puts back what somebody clicked. A board belongs to its team, which may change the columns. Who can see a board, GitHub lets no program change: the end of the run says when an owner has to click.

| File | Says | On GitHub |
|---|---|---|
| [`repository.yaml`](repository.yaml) | what every repository has: issues, one way to merge, its first branch | each repository: Settings, General |
| [`board.yaml`](board.yaml) | which board a new team's board is a copy of, with which columns, and who can see it | [our boards](https://github.com/orgs/pavedroads/projects) |

### Guards: what is allowed

The workflow [`settings.yml`](../.github/workflows/settings.yml) writes them, and reads them back. It never takes a rule away: an owner does that.

| File | Says | On GitHub |
|---|---|---|
| [`organization.yaml`](organization.yaml) | what somebody may do just because they are a member: almost nothing. A right comes from a team. Also how we introduce ourselves, and that a version which is out never changes | [Member privileges](https://github.com/organizations/pavedroads/settings/member_privileges), [Repository](https://github.com/organizations/pavedroads/settings/repository-defaults) |
| [`actions.yaml`](actions.yaml) | which actions a workflow may use, what it may do, and what may start it | [Actions](https://github.com/organizations/pavedroads/settings/actions). What may start it: each repository, Settings, Actions, Policies |
| [`security.yaml`](security.yaml) | that GitHub names known flaws in the packages that we use, and stops keys of a known kind before they get in. In every public repository | [Advanced Security](https://github.com/organizations/pavedroads/settings/security_products) |
| [`rules/`](rules) | what nobody can do to `main`, to a version and to a wiki, not even an owner: [see below](#the-rules) | each repository: Rules, for example [those of payments](https://github.com/pavedroads/product-api-payments/rules) |

### Clicks: what GitHub lets no program do

An owner clicks these by hand. **A line here changes nothing on GitHub.** It says how GitHub should be. Every hour `settings.yml` compares what GitHub shows to a program, and is red until both are the same. The rest, such as `trusts` and `key`, Security looks at once a month.

| File | Says | On GitHub |
|---|---|---|
| [`apps.yaml`](apps.yaml) | each of our Apps: its rights, and where it is installed. [See below](#our-apps) | [Registered GitHub Apps](https://github.com/organizations/pavedroads/settings/apps), [Installed GitHub Apps](https://github.com/organizations/pavedroads/settings/installations) |
| [`icons/`](icons) | a picture for each of our Apps, under its name: the `.svg` to change, and the `.png` made from it, because GitHub takes no `.svg`. [See below](#the-icons) | the page of the registered App: Display information. No program of ours looks whether it is there |
| [`buttons.yaml`](buttons.yaml) | every other button: what we want there, and who looks, the program every hour or Security once a month | the page under `where`. The monthly lines have none |

### Updates: when newer versions are offered to us

| File | Says | On GitHub |
|---|---|---|
| [`dependabot.yml`](dependabot.yml) | where Dependabot looks for new versions, and when | the file `.github/dependabot.yml` of a repository. It is a copy of the parts that fit there. Pave, our platform program, brings it by pull request |

### A public key, and no setting

| File | Says | On GitHub |
|---|---|---|
| [`pave.pub`](pave.pub) | Pave's public key. Everybody can read our runs, so a run locks with it what strangers may not read. Only Pave can open that | nowhere |

## Our Apps

An App is an account for a program, with only the rights that we give it. This is `apps.yaml` as a picture:

![Each of our GitHub Apps in a row: who works with it, what it may do, and where it is installed. security-scanning is installed in two repositories only, sign-in nowhere, because it has no right, and all others in every repository.](../docs/drawings/apps.png)

*Its source is [apps.drawio](../docs/drawings/apps.drawio).*

**Registered is not installed.** GitHub has a page for each, and its menu calls both "GitHub Apps":

- [Registered GitHub Apps](https://github.com/organizations/pavedroads/settings/apps), under "Developer settings", shows every App that is ours.
- [Installed GitHub Apps](https://github.com/organizations/pavedroads/settings/installations), under "Third-party Access", shows every App that has rights here.

So `sign-in` stands on the first page only, and that is right. It tells our sign-in who somebody is, and has no right that one could install. Each of us authorizes it once, at the first sign-in. From then on it stands in [your own settings](https://github.com/settings/apps/authorizations). When somebody installs it anyway, the next run of `settings.yml` is red.

What the words in `apps.yaml` mean:

| Word | Says |
|---|---|
| `name` | our name for it. On GitHub `pavedroads-` stands in front. No program of ours relies on it, because a name can change, and can go to somebody else |
| `id`, `client` | its App ID and its Client ID on GitHub |
| `does` | its job, in one sentence |
| `may` | its rights, in GitHub's words. To these GitHub adds `metadata: read` by itself. `{}` is no right at all |
| `sits` | where it is installed: `everywhere`, in the repositories named there, or `nowhere` |
| `key` | where its key lies. With `none` it has none. `sign-in` has [a client secret](https://github.com/pavedroads/team-platform/blob/main/org/sign-in.md#1-the-app-that-people-sign-in-with) instead |
| `trusts` | what takes the place of a key: GitHub gives the rights to this one workflow, on `main`, when one of these `starts` it |

**An App needs one more right?** Change its line and its box in the drawing, and Security agrees. Then an owner clicks twice: the right at the registered App, and a yes at the installed one. Until then `settings.yml` is red. Never add a right only to make an error go away.

An App needs a new key, or does not work? [The pages for owners](https://github.com/pavedroads/team-platform/blob/main/org/github.md#our-six-apps).

### The icons

So that you see on GitHub which program did something, each App has its own icon. The colour says whose App it is: gold for Platform, purple for Security.

| | App | The picture |
|---|---|---|
| <img src="icons/platform.png" width="40" alt=""> | `platform` | layers on a thick base: the platform that carries every app |
| <img src="icons/approval.png" width="40" alt=""> | `approval` | a seal with a check mark: a yes that counts |
| <img src="icons/org-admin.png" width="40" alt=""> | `org-admin` | people: who is in which team |
| <img src="icons/org-settings.png" width="40" alt=""> | `org-settings` | a gear: the settings |
| <img src="icons/security-scanning.png" width="40" alt=""> | `security-scanning` | a magnifying glass on a shield: our scanner |
| <img src="icons/sign-in.png" width="40" alt=""> | `sign-in` | an arrow into a door |

**A new icon, or a new App?** Draw the `.svg` with one white sign on a plain square, in the colour of the team: `#A87606` or `#6B52B0`. GitHub cuts it to a circle, so keep the corners empty. Save it as `.png` too, 512 by 512 pixels. After the merge an owner opens the App under [Registered GitHub Apps](https://github.com/organizations/pavedroads/settings/apps), uploads the `.png` under "Display information", and gives the badge the same colour. The drawing above shows the icons too, so it changes with them.

## The rules

GitHub calls them rulesets. Each `.json` is one, in the form in which GitHub takes it.

| File | In plain words | Where |
|---|---|---|
| [`main.json`](rules/main.json) | Nobody pushes to `main`, deletes it or changes what is in it already. A change comes as a pull request. Where the check `approval` stands too, it also waits for a yes on our approval page | everywhere but in the wikis. `approval` not everywhere yet: see `where.yaml` |
| [`wiki.json`](rules/wiki.json) | The same for a wiki, but without the pull request: a team writes straight into its own | in each `team-…` |
| [`tags.json`](rules/tags.json) | Nobody moves or deletes a version | everywhere |
| [`versions.json`](rules/versions.json) | Only Pave makes a version | everywhere but in our own tools. `where.yaml` says why |
| [`where.yaml`](rules/where.yaml) | Where each rule stands, and in which order they go on, so that nobody is locked out | |

Two lines of `where.yaml` have no file: `approval` is the check inside `main`, and `starts` is the list in `actions.yaml`. The repositories in it are those of [`repositories.yaml`](../repositories.yaml). A private repository has no rules: GitHub gives us none for it on our plan.

## Change a setting

Change its line and open a pull request, and Security agrees. After the merge a program does the rest. [Step by step, and what to do when a run is red](../docs/a-setting-has-to-change.md).

The last runs: [settings](https://github.com/pavedroads/company-org/actions/workflows/settings.yml), [people](https://github.com/pavedroads/company-org/actions/workflows/people.yml). How the programs do it: [`programs/`](../programs/README.md).

A new file in this folder also needs its line on this page and its box in the drawing. `ci.yml` asks for both.
