<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep loyalty tier values in `src/data/loyalty.ts` so the displayed rewards and business-rule tests share one source.
- Keep delivery-center guidance in `src/data/delivery.ts` and reuse it on every delivery surface to avoid inconsistent distance wording.
- Vehicle specifications are optional and missing photos use a neutral icon; show only confirmed vehicle details instead of inventing specifications or substituting another vehicle's photo.
- Use one single background image for every page, selected in the root layout, so all pages share the same framing and overlays.
- Mark gallery images requiring full visibility with `uncroppedImages` in vehicle data; detail photos and thumbnails use contain for those URLs to preserve the original pixels without cutting off tall subjects.
- Vehicle photos use aligned 16:10 assets in corresponding view order (front, front-right, front-left, trunk); keep cards unzoomed so their framing matches detail galleries.
- Keep gearbox options and matching in `src/data/vehicle-search.ts`, with selection in URL search state; jump to the first available confirmed match without filtering or reordering the fleet, respecting reduced-motion settings.
