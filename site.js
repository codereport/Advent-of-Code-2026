// TinyAPL token colors follow ArrayBox. Source stays plain text in index.html,
// so solutions remain readable when JavaScript is disabled.
const functions = new Set(Array.from("+-×÷*⍟√⌊⌈⸠⌹!|⊕⊗∡ℜℑ⧺ⵧ⊥⊤=≠<≤≥>≡≢⊲⊴⊵⊳≈∧∨⍲⍱~∪∩§⍳⍸∊⍷⋷⋵⍴ϼ?…⍮‥߹↑↓⊂⊆⫇⍋⍒⌿,⍪⌽⍉⊃⊇⌷⊢⊣⍎⍕↗⇂↾⊏⊐⨳⩔⩓"));
const monadic = new Set(Array.from("/\\¨ᐵᑈᑣᑒ∙⊞◡◠ᓗᓚ⌓⌸⌺∵⫤˝⥼⥽⍦⑴⤺µ"));
const dyadic = new Set(Array.from("⍨∘⍛⊸⟜⸚«»⇾⇽⫣⊩⍤⍥⍣⁖⍢⎊@⬚○⍜⍫"));

function highlightTinyAPL(element) {
  // Match whole strings and comments before classifying individual glyphs.
  const tokens = element.textContent.match(/⍝[^\n]*|⟃[\s\S]*?(?:⟄|$)|"(?:\\[\s\S]|[^"\\])*"|'(?:''|[^'])*'|¯?(?:\d+\.?\d*|\.\d+)(?:⏨[+-]?\d+)?(?:ᴊ¯?\d+\.?\d*)?|[A-Za-z_][A-Za-z_0-9]*|[\s\S]/gu) || [];
  const fragment = document.createDocumentFragment();

  for (const token of tokens) {
    let kind;
    if (token.startsWith("⍝") || token.startsWith("⟃")) kind = "comment";
    else if (token.startsWith('"') || token.startsWith("'")) kind = "string";
    else if (/^[¯\d.∞⍬∻⦻∅]/u.test(token)) kind = "number";
    else if (functions.has(token) || /^[A-Z]/.test(token)) kind = "function";
    else if (monadic.has(token) || /^_[A-Za-z][A-Za-z0-9]*$/.test(token)) kind = "monadic";
    else if (dyadic.has(token) || /^_[A-Za-z][A-Za-z0-9]*_$/.test(token)) kind = "dyadic";

    if (kind) {
      const span = document.createElement("span");
      span.className = `syntax-${kind}`;
      span.textContent = token;
      fragment.append(span);
    } else {
      fragment.append(document.createTextNode(token));
    }
  }

  element.replaceChildren(fragment);
}

document.querySelectorAll("code.tinyapl").forEach(highlightTinyAPL);

document.querySelectorAll("[data-copy]").forEach((button) => {
  const code = document.getElementById(button.dataset.copy);
  if (!code) return;
  button.hidden = false;
  let resetTimer;

  button.addEventListener("click", async () => {
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(code.textContent);
      clearTimeout(resetTimer);
      button.dataset.copied = "";
      button.querySelector("span").textContent = "Copied!";
      status.textContent = "Code copied to clipboard.";
      resetTimer = setTimeout(() => {
        delete button.dataset.copied;
        button.querySelector("span").textContent = "Copy code";
        status.textContent = "";
      }, 2000);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Could not access the clipboard. Code selected; use your browser’s Copy command.";
      code.closest("pre").focus();
    }
  });
});
