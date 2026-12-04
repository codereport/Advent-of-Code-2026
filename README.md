<h1 align="center">🎄 Advent of Code 2026</h1>

<p align="center">
  Solutions in <a href="https://beta.tinyapl.rubenverg.com/">TinyAPL</a>
</p>

<p align="center">
  <a href="https://codereport.github.io/Advent-of-Code-2026/">View site</a>
  · <a href="https://arraybox.dev/?aoc=1&amp;year=2026&amp;day=1&amp;part=2&amp;bg=snow#jstS">Day 1 in ArrayBox</a>
  · <a href="https://arraybox.dev/?aoc=1&amp;year=2026&amp;day=2&amp;part=2&amp;bg=snow#sJWB">Day 2 in ArrayBox</a>
</p>

<p align="center">
  <a href="https://codereport.github.io/Advent-of-Code-2026/#day-1">
    <img src="assets/readme-day01.png" width="960" alt="Day 01 · Both parts complete. TinyAPL solutions with ArrayBox syntax highlighting. Click to view the site.">
  </a>
</p>

<details>
<summary>Day 01 · ★★ · Copy solution</summary>

```apl
⦅×/3↑⍒∘⋵⦆     ⍝ Part 1
⦅×/3↑·⍋∞@0∘⋵⦆ ⍝ Part 2
```

[Open in ArrayBox](https://arraybox.dev/?aoc=1&year=2026&day=1&part=2&bg=snow#jstS) · [Watch walkthrough](https://www.youtube.com/watch?v=BlNgUoj-T7o)

</details>

<p align="center">
  <a href="https://codereport.github.io/Advent-of-Code-2026/#day-2">
    <img src="assets/readme-day02.png" width="960" alt="Day 02 · Both parts complete. TinyAPL solutions with ArrayBox syntax highlighting. Click to view the site.">
  </a>
</p>

<details>
<summary>Day 02 · ★★ · Copy solution</summary>

```apl
s‿t ← 'roygbv'‿'rvbgyo'
P1  ← ⦅+/6-6|·-⌺0⍪s∘⍳⦆ ⍝ Part 1
P2  ← P1∘⦅t⋵⌿⊣⦆        ⍝ Part 2
```

[Open in ArrayBox](https://arraybox.dev/?aoc=1&year=2026&day=2&part=2&bg=snow#sJWB) · [Watch walkthrough](https://www.youtube.com/watch?v=Jpwa1O3isIo)

</details>
