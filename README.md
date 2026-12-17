# phi-form-guard

A small JavaScript guard for public inquiry forms. It stops a standard form submission when a message resembles a common identifier or combines contact details with clinical terms. It returns reason codes without repeating the text. No dependencies or network connection required.

**Use fictional inputs only.** A clear result means none of the selected patterns matched. It cannot establish that a message is safe to send.

## Try it

[Download the ZIP](https://github.com/GurjeetSinghMD/phi-form-guard/archive/refs/heads/main.zip), unzip it and open `demo.html` in a current browser. The demo works offline.

| Choose an example | What to expect |
|---|---|
| **Office hours** | No rule matches. The demo ends without sending anything. |
| **Record number** | The guard stops submission and flags the medical record number. |

Try removing the sample number and press **Test submission** again. All examples are invented. The demo has no submission destination, and its content security policy blocks form actions and network connections.

## Use one file on a test page

Copy `phi-form-guard.js` alongside your page. Keep the full MIT notice in the file. Load it before other scripts that handle submissions. Add `data-phi-guard` to each standard HTML form to opt in. The following example disables its own destination for testing.

```html
<meta http-equiv="Content-Security-Policy" content="form-action 'none'">
<script src="./phi-form-guard.js"></script>
<form data-phi-guard method="post" autocomplete="off">
  <label>Message <textarea name="message" spellcheck="false"></textarea></label>
  <button>Test submission</button>
</form>
```

The capture listener runs on the window before ordinary form or document submit handlers. On a match, it cancels submission, stops later listeners and focuses an accessible message. An unflagged submission continues to the host page. The host remains responsible for every subsequent use of the data. The example above also blocks that path.

## Custom integration

Call `PhiFormGuard.attach(form, onBlock)` instead of adding the attribute to supply your own warning. It returns a detach function. The callback gets a frozen verdict with `blocked` and `reasons` only. Use `PhiFormGuard.labels[id]` for display. To repeat a check before a custom send, call `PhiFormGuard.check(form, submitter)` or scan the exact outgoing values. Stop if the script is unavailable, the check fails or the verdict is blocked. This example assumes the page has an element with `id="notice"` for feedback.

```js
function allowExample(entries) {
  try {
    return window.PhiFormGuard?.scan(entries)?.blocked === false;
  } catch {
    return false;
  }
}
const example = [
  {field: 'email', value: 'demo@example.invalid'},
  {field: 'message', value: 'A question about a prescription'}
];
if (!allowExample(example)) {
  // Stop here and show a warning without repeating the submitted text.
  document.getElementById('notice').textContent = 'Please remove sensitive details.';
}
```

`scan` accepts a string or an array of string values wrapped as `{field, value}`. Field names are optional. An empty list is allowed. Valid form controls, associated external controls, hidden values and selected options are checked. Disabled controls and unchecked options are skipped. File selection, nonempty passwords, unsupported controls, excessive input and inspection errors cause a stop. File contents are never read. The defaults allow up to 256 controls and entries and 32,768 UTF-16 units of values plus field hints.

## What the five rules look for

| Rule | Match |
|---|---|
| Social Security number | Nine digits in common US formats, including unformatted digits |
| Date of birth | A recognizable birth label with a numeric or named-month date |
| Medical record number | A record, chart or patient ID label with a number or alphanumeric code |
| Insurance ID | A member, policy, subscriber or insurance label with a code |
| Contact with clinical terms | A US-style phone number or email plus a clinical term, even in separate fields |

A nonempty field explicitly labeled with a supported identifier can also trigger a stop. Labels and keywords are English. Clinical terms alone, a lone contact address, and ordinary unlabeled dates are generally allowed. Names, addresses, uncued dates, rare conditions, non-US formats, obfuscation, other languages and identifying narratives may pass. Ordinary nine-digit references or routine appointment inquiries may be blocked.

## Boundaries

- This guard sees standard, cancelable submit events on opted-in forms in the current document. Use `requestSubmit()`. Direct `form.submit()`, custom network sends, early listeners, autosave, session replay, input tracking, shadow roots, other frames, rich text editors, disabled JavaScript and direct server requests can bypass it.
- Do not put trackers, recording scripts, remote spellchecking or pre-submission data collection on a sensitive form. Avoid requesting sensitive details. Use a separate appropriate channel if they are needed.
- For a real integration, independently enforce the intended data boundary on the server before logging, saving, processing or forwarding. Test all paths with fictional values. A client-side check alone cannot guarantee that a website receives no sensitive data.

## Build and verify

No install is needed. Edit trusted patterns in `rules.json`. Run `node tools/build.mjs` with Node 22 to update the embedded rules and the standalone HTML with fresh script and style hashes. The browser never fetches the JSON file. Treat rule changes as code changes.

Run `node --test tests/rules.test.cjs`. Open `tests/browser.html` in Chrome to check the standalone script with standard forms. Try the demo offline and inspect the Network panel. A local file load is expected. No external request is needed.

## Privacy and limitations

Host the script and rules on your own site. The guard checks selected patterns in the browser. It can miss protected health information (PHI), flag harmless text or be bypassed. It does not de-identify data.

The guard itself does not store form entries or transmit them anywhere. Your form and other scripts may capture or transmit text before a warning appears, even if submission is blocked. Test the entire page and provide a secure channel for medical information.

## License and support

By [Gurjeet Singh](https://github.com/GurjeetSinghMD).

Released under the [MIT License](./LICENSE). The software is provided “as is,” without warranty of any kind. It provides no medical or legal advice and does not guarantee privacy, security or HIPAA compliance.

The authors provide code only, with no hosting, monitoring or support service. No business associate agreement (BAA) is offered or created by this license. You are responsible for testing your deployment and obtaining any agreements it requires.

Use synthetic examples only. Never send patient information, real form entries, credentials, logs or screenshots to the authors or post them in issues, discussions or pull requests.
