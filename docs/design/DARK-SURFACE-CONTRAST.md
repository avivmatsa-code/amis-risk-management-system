# Dark Surface Contrast Guidance

AMIS Clear UI v0.2 keeps the approved theme token values exactly as defined in `amis-tokens.css`. Do not invent alternate color values.

When a surface uses white text on a solid brand background, such as an application header, use the darker approved token:

```css
.app-header {
  background: var(--brand-active);
  color: #fff;
}
```

For a primary action placed on that dark header/background, use the approved hover token as the filled color and add the required visible border/inner outline:

```css
.app-header .button-primary {
  background: var(--brand-hover);
  color: #fff;
  border-color: var(--header-primary-button-border);
  box-shadow: inset 0 0 0 1px var(--header-primary-button-inner-outline);
}
```

Why: the exact approved `brand-primary` values for Turquoise and Sunset are not dark enough for normal-size white text on a full dark surface. The approved `brand-active` and `brand-hover` values provide stronger contrast while staying inside the official theme palette.

Do not change semantic status colors by theme. Success, warning, danger, and info remain fixed.

