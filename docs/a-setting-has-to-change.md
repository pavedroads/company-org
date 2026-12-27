# A setting has to change

All of GitHub's settings stand in [`settings/`](../settings), in GitHub's own words. [Which file is for what](../settings/README.md). Do not click: the next run puts back whatever a program can set.

1. Change the line and open a pull request. The check knows GitHub's words for the settings: it refuses a wrong one, and names the right one when yours is close to it. Look twice in `apps.yaml` and `dependabot.yml`: there it does not know them.
2. Security agrees.
3. After the merge `settings.yml` writes it and reads it back, or `people.yml` when it is about repositories or boards. A green run means that GitHub has it. Only after a change in `board.yaml` read its last lines: they say what an owner has to click.

**Red, "did not take".** GitHub said yes and changed nothing, or our plan does not have it. Run `npm run settings` with a right of your own to see which one it is, and take the line out again.

**Red, "only a person can put right".** An App or a button is not as its line says. Everybody can read the run, so it does not say which one. `npm run settings` with a right of your own does.

**A setting without a field.** Some have only a button. They stand in `buttons.yaml` with the value we want. An owner presses the button, and the run tells us when somebody pressed it again.

**A rule for code or versions.** The rule stands in `settings/rules/`, and `where.yaml` says in which repositories. Nobody can go around a rule, owners neither. So first try a new one in one repository that nobody needs today. What an owner can still do when nobody can say yes, and what that leaves behind: [here](an-owner-in-an-emergency.md).

**A line less in `security.yaml`.** The check refuses it, because GitHub switches off whatever is missing. Write `disabled` if that is what you want.
