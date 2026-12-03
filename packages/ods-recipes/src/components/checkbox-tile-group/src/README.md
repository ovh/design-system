# Checkbox Tile Group

The Checkbox Tile Group lets users choose several options, each drawn as a Tile with a title and a short description.
The whole tile ticks its checkbox. The tiles stack on a narrow container and sit two by two on a wide one.
Use it when each option needs a sentence to be understood, such as the rights of a role or the features of a plan.

## Do's & don'ts

### Do

- Replace the options with your own, and keep each description to one short sentence.
- Keep the group label: screen readers announce it before the first option.
- Say why an option is disabled next to the group, at full contrast: the keyboard skips a disabled option, and its tile
  dims its text.
- Add the id of the helper or error of the field to the `aria-describedby` of each option, as the demo does: the
  description of an option replaces the one the field gives.

### Don't

- Use it when only one option can be chosen: use the Radio Tile Group instead.
- Put a link or a button inside a tile: a click on the tile ticks its checkbox.
- Use it for a long list of options: a Checkbox Group takes less room.
