# Radio Tile Group

The Radio Tile Group lets users choose one option, each drawn as a Tile with a title and a short description.
The whole tile selects its radio, and the arrow keys move from one option to the next. The tiles stack on a narrow
container and sit two by two on a wide one.
Use it when each option needs a sentence to be understood, such as the role of a user or the plan of a service.

## Do's & don'ts

### Do

- Replace the options with your own, and keep each description to one short sentence.
- Select an option by default, preferably the safest one, so that the group always has a value.
- Say why an option is disabled next to the group, at full contrast: the keyboard skips a disabled option, and its tile
  dims its text.
- Add the id of the helper or error of the field to the `aria-describedby` of each option, as the demo does: the
  description of an option replaces the one the field gives.

### Don't

- Use it when several options can be chosen together: use the Checkbox Tile Group instead.
- Put a link or a button inside a tile: a click on the tile selects its radio.
- Use it for a long list of options: a Radio Group or a Select takes less room.
