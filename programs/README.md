# programs/

The programs that make GitHub look as the files of this repository say. Four of them do the work, and everything else here helps them.

![The programs in layers. All of them read the files first. In a pull request check.ts and plan.ts only answer a question. On main people.ts and settings.ts look at GitHub, compare it with the files and change it. Every change goes through github.ts, which lets out only what is on the program's list. What strangers may not read is locked, and only Pave fetches and opens it.](../docs/drawings/programs.png)

*Its source is [programs.drawio](../docs/drawings/programs.drawio), and [this is how to change it](https://pavedroads.github.io/company-handbook/do/change-a-drawing/).*

**For whom:** whoever wants to know what happens after a merge here, or has to change one of these programs.

## The four that do the work

| Program | The question that it answers | Who starts it | Can it change GitHub? |
|---|---|---|---|
| [`check.ts`](check.ts) | Are the lists and the settings right? | [`ci.yml`](../.github/workflows/ci.yml) in each pull request. You too, by hand | no, it does not even ask GitHub |
| [`plan.ts`](plan.ts) | What would a merge change for people, teams, boards and repositories? The answer stands below the pull request, unless that comes from a fork | `ci.yml` | no, it compares with what the last run saw |
| [`people.ts`](people.ts) | Are people, teams, boards, wikis and repositories as the files say? | [`people.yml`](../.github/workflows/people.yml) after each merge and every hour. An owner, by hand | yes, with `--write` |
| [`settings.ts`](settings.ts) | Are GitHub's settings and rules as [`settings/`](../settings/README.md) says? | [`settings.yml`](../.github/workflows/settings.yml), the same way | yes, with `--write` |

The first lines of each file say how to start it.

## What a run does

1. **Read.** All files, before anybody asks GitHub. A mistake in a `.yaml` is named with its file and line. `settings.ts` then stops, and `people.ts` goes on with what it could read.
2. **Look.** What is on GitHub now? `people.ts` also keeps what it saw. The next run starts from it, and `plan.ts` needs nothing else.
3. **Compare.** Files here, GitHub there. The result is a list of changes in plain sentences, and what only a person can do.
4. **Change.** One after the other. When one fails, the run is red. What depends on it waits for the next run, and the rest goes on.
5. **Look again.** GitHub sometimes says yes and changes nothing. Then the run is red too.

## What each part is for

| Part | For | Used by |
|---|---|---|
| [`files.ts`](files.ts) | reads `teams/` and the lists | all four |
| [`settings-files.ts`](settings-files.ts) | reads `settings/`, and compares its words with those that GitHub knows | `check.ts`, `settings.ts` |
| [`rules.ts`](rules.ts) | reads `settings/rules/`, and says which rule belongs in which repository | all four |
| [`words.json`](words.json) | the words that GitHub knows | `settings-files.ts` |
| [`words.ts`](words.ts) | makes `words.json` from GitHub's own description of its API, when somebody starts it by hand | `settings-files.ts` |
| [`seen.ts`](seen.ts) | step 2: asks GitHub for all that `people.ts` looks after | `people.ts` |
| [`compare.ts`](compare.ts) | step 3: says what has to change, and in which order. No network | `people.ts`, and through it `plan.ts` |
| [`change.ts`](change.ts) | step 4: does it | `people.ts` |
| [`github.ts`](github.ts) | the only door for a change. It also waits when GitHub is busy, and never takes half an answer for a whole one | `people.ts`, `settings.ts` |
| [`news.ts`](news.ts) | locks what strangers may not read. Only Pave, our platform program, can open it | `people.ts`, `settings.ts` |
| [`copy.ts`](copy.ts) | copies the template and every team's board once a night, because GitHub keeps nothing of a deleted one | `people.ts` |
| [`last-seen.sh`](last-seen.sh) | fetches what the last run of `people.yml` saw | `ci.yml`, `people.yml` |
| [`company-specs/`](company-specs) | a copy of [our own words](https://github.com/pavedroads/company-specs): which names repositories have, and which numbers the accounts of our Apps | all four |
| [`yaml/`](yaml) | a copy of a program that reads YAML | all four |

`settings.ts` does the steps 2 to 5 by itself, in one file.

## What you can rely on

- **A change that is not on the list never leaves.** `PEOPLE_MAY` in `change.ts` and `SETTINGS_MAY` in `settings.ts` name every call that may change something, and `github.ts` stops any other one. None of them deletes a repository, a board or a team.
- **No line in the lists makes somebody an owner, a maintainer or an Admin.** `github.ts` stops that too.
- **No package is installed while a run holds a right.** Node starts these files as they are. That is why `company-specs/` and `yaml/` are copies.
- **No secret in the open.** Everybody can read our runs. So they print only what strangers may read, and lock the rest.

## Change something here

```sh
npm ci && npm run types && npm test    # the tests play GitHub, in a few seconds
```

An owner can also ask what `people.ts` and `settings.ts` would change right now: [how](../README.md#how-it-works).

- **It has to change one more thing on GitHub?** Add the call to the list of the program. If the App has no right for it yet, that is a line in [`apps.yaml`](../settings/README.md#our-apps), and an owner's click.
- **A new file here** needs its line on this page and its box in the drawing. `ci.yml` asks for both.
- **A run is red?** [`people.yml`](../docs/the-check-has-stopped.md), [`settings.yml`](../docs/a-setting-has-to-change.md).
