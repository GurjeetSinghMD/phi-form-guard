'use strict';
// Synthetic cases only. The page policy also disallows every form destination.
const cases = document.getElementById('cases');
const results = document.getElementById('results');
let passed = 0, total = 0, downstream = 0, dataEvents = 0;
document.addEventListener('formdata', () => dataEvents++);
document.addEventListener('submit', event => {
  downstream++;
  event.preventDefault();
});
function test(name, run) {
  total++;
  const line = document.createElement('li');
  let ok = false;
  try { ok = !!run(); } catch { ok = false; }
  if (ok) passed++;
  line.textContent = (ok ? 'PASS ' : 'FAIL ') + name;
  results.append(line);
}
function setup(html, marked = true, extra = '') {
  cases.innerHTML = '<form id="sample" autocomplete="off" ' + (marked ? 'data-phi-guard' : '') +
    '>' + html + '</form>' + extra;
  return document.getElementById('sample');
}
function submit(form, blocked, button) {
  const before = downstream;
  form.requestSubmit(button);
  return downstream === before + (blocked ? 0 : 1);
}
const contact = '<input name="email" value="demo@example.invalid">';
const clinical = '<textarea name="message">migraine</textarea>';
const id = '<input name="mrn" value="DEMO-0042">';
test('ordinary submit reaches host exactly once', () => submit(setup(contact), false));
test('explicit opt-in only', () => submit(setup(id, false), false));
test('cross-field contact and condition', () => submit(setup(contact + clinical), true));
test('outside control linked with form attribute', () =>
  submit(setup(clinical, true, '<input form="sample" value="202-555-0142">'), true));
test('id and format rule', () => submit(setup('<input value="000-00-0000">'), true));
test('native date field', () => submit(setup('<input type="date" name="dateOfBirth" value="2000-01-01">'), true));
test('autocomplete birth date', () => submit(setup('<input autocomplete="bday" value="2000-01-01">'), true));
test('short accessible label', () => submit(setup('<input aria-label="Insurance ID" value="XYZ">'), true));
test('visible field label', () => submit(setup('<label for="test">MRN</label><input id="test" value="XYZ">'), true));
test('instruction label is not an ID field', () =>
  submit(setup('<label>Please omit MRN or DOB<input value="hours"></label>'), false));
test('unchecked radio and disabled fields ignored', () =>
  submit(setup('<input type="radio" name="mrn" value="test"><fieldset disabled>' + id + '</fieldset>'), false));
test('checked checkbox included', () => submit(setup(contact + '<input type="checkbox" checked value="pain">'), true));
test('all selected options checked', () =>
  submit(setup(contact + '<select multiple><option selected>hours</option><option selected>pain</option></select>'), true));
test('hidden ID included', () => submit(setup('<input type="hidden" name="memberId" value="TEST">'), true));
test('named elements cannot replace form methods', () => submit(setup('<input name="elements"><input name="hasAttribute">' + id), true));
test('submitter value checked', () => {
  const f = setup('<button name="action" value="MRN: TEST-000">Submit</button>');
  return submit(f, true, f.querySelector('button'));
});
test('only the selected submitter is checked', () =>
  submit(setup('<button value="MRN: TEST-000">Other</button>'), false));
test('file not read or sent', () => {
  const f = setup('<input type="file">');
  const fake = new DataTransfer();
  fake.items.add(new File(['mock'], 'synthetic.txt'));
  f.querySelector('input').files = fake.files;
  return submit(f, true) && PhiFormGuard.check(f).reasons[0] === 'attachment';
});
test('empty file control allowed', () => submit(setup('<input type="file">'), false));
test('password field stops check', () => submit(setup('<input type="password" value="fictional">'), true));
test('callback receives only a category, detach works', () => {
  const f = setup(id, false);
  let verdict;
  const detach = PhiFormGuard.attach(f, v => { verdict = v; });
  const ok = submit(f, true) && JSON.stringify(verdict) === '{"blocked":true,"reasons":["mrn"]}';
  detach();
  return ok && submit(f, false);
});
test('single accessible warning with no raw value and retry', () => {
  const f = setup('<input value="MRN: DEMO-0042">');
  if (!submit(f, true) || !submit(f, true)) return false;
  const notices = f.querySelectorAll('[role="alert"]');
  if (notices.length !== 1 || notices[0].textContent.includes('DEMO')) return false;
  f.querySelector('input').value = 'hours';
  return submit(f, false) && !f.querySelector('[role="alert"]');
});
test('malformed form returns an error category', () => PhiFormGuard.check(null).reasons[0] === 'unsupported');
test('excessive control count blocks', () => submit(setup('<input>'.repeat(257)), true));
test('guard did not trigger formdata', () => dataEvents === 0);
cases.replaceChildren();
document.getElementById('summary').textContent = passed + '/' + total + ' passed';
