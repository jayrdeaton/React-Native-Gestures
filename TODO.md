# TODO

## Use `@rific/core`'s size hook (Jay, 2026-12-30: yes)

From the 2026-12-30 audit of the `@rific` and `@tastic` packages. `src/useOwnSize.ts` guards against the same lost first layout as `useSettledLayout`, which is moving from `@tastic/core` to `@rific/core` (its TODO.md).

- Once that's released, `SwipeToDismiss` and `PinchZoomView` use it and `useOwnSize` is deleted. Move its tests there if they cover more: it measures `offsetWidth`, which is right inside a turned frame, and ignores a layout with no width or height.
