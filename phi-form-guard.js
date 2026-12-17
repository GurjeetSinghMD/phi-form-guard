/*!
MIT License

Copyright (c) 2026 Gurjeet Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(function (root) {
  'use strict';

  // JSON is embedded so file:// and offline sites need just this script.
  const rules = {
    "version": 1,
    "maxCharacters": 32768,
    "maxEntries": 256,
    "standalone": [
      {
        "id": "ssn",
        "label": "Social Security number",
        "field": "^(?:(?:your|my|patient['’]?s?|client|user|primary|secondary|contact|applicant)\\s+){0,2}\\b(?:ssn|social\\s*security(?:\\s*number)?)\\b(?:\\s+(?:number|id|no|year|month|day|required))?[\\s*:#.]*$",
        "pattern": "(?<![a-z0-9])\\d{3}[\\s.-]?\\d{2}[\\s.-]?\\d{4}(?![a-z0-9])"
      },
      {
        "id": "dob",
        "label": "Date of birth",
        "field": "^(?:(?:your|my|patient['’]?s?|client|user|primary|secondary|contact|applicant)\\s+){0,2}\\b(?:d\\.?\\s?o\\.?\\s?b|date\\s*of\\s*birth|birth\\s*date|birthday|bday)\\b(?:\\s+(?:number|id|no|year|month|day|required))?[\\s*:#.]*$",
        "pattern": "(?:\\b(?:d\\.?\\s?o\\.?\\s?b|date\\s*of\\s*birth|birth\\s*date|birthday|bday)\\b|\\bbirth\\s*day|\\bborn(?:\\s+on)?\\b)(?:\\s+(?:is|was))?[\\s:#=.,-]{0,12}(?:\\d{1,4}[./ -]\\d{1,2}[./ -]\\d{1,4}|\\d{6,8}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z.]{0,7}\\s+\\d{1,2}(?:st|nd|rd|th)?[,\\s]+\\d{2,4}|\\d{1,2}[\\s-]+[a-z]{3,9}[\\s,-]+\\d{2,4})\\b"
      },
      {
        "id": "mrn",
        "label": "Medical record number",
        "field": "^(?:(?:your|my|patient['’]?s?|client|user|primary|secondary|contact|applicant)\\s+){0,2}(?:m\\.?\\s?r\\.?\\s?n|medical\\s*record|patient\\s*id|chart\\s*(?:number|no|id|#))(?:\\s*(?:number|no|id|#))?(?:\\s+(?:number|id|no|year|month|day|required))?[\\s*:#.]*$",
        "pattern": "\\b(?:m\\.?\\s?r\\.?\\s?n|medical\\s*record|patient\\s*id|chart\\s*(?:number|no|id|#))(?:\\s*(?:number|no|id|#))?(?:\\b|(?<=#)|(?=\\d))(?:\\s+(?:is|was))?[\\s:#=.,-]{0,12}(?:[a-z]{1,8}\\s+(?=\\d))?(?=[a-z0-9-]{0,40}\\d)[a-z0-9][a-z0-9-]{2,39}\\b"
      },
      {
        "id": "insurance",
        "label": "Insurance ID",
        "field": "^(?:(?:your|my|patient['’]?s?|client|user|primary|secondary|contact|applicant)\\s+){0,2}(?:(?:insurance|insurer|health\\s*plan)(?:\\s*(?:member|policy|group|subscriber))?|member|policy|subscriber|beneficiary|group|medicare|medicaid)\\s*(?:id|number|no|#)(?:\\s+(?:number|id|no|year|month|day|required))?[\\s*:#.]*$",
        "pattern": "\\b(?:(?:insurance|insurer|health\\s*plan)(?:\\s*(?:member|policy|group|subscriber))?|member|policy|subscriber|beneficiary|group|medicare|medicaid)\\s*(?:id|number|no|#)(?:\\b|(?<=#)|(?=\\d))(?:\\s+(?:is|was))?[\\s:#=.,-]{0,12}(?:[a-z]{1,8}\\s+(?=\\d))?(?=[a-z0-9-]{0,40}\\d)[a-z0-9][a-z0-9-]{2,39}\\b|\\b(?:insurance|medicare|medicaid)\\b(?:\\s+(?:is|was))?[\\s:#=.,-]{0,12}(?=[a-z0-9-]{0,40}\\d)[a-z0-9][a-z0-9-]{2,39}\\b"
      }
    ],
    "combined": {
      "id": "contactClinical",
      "label": "Contact details with clinical terms",
      "email": "[a-z0-9.!#$%&'*+/=?^_{}~-]{1,64}@[a-z0-9-]{1,63}(?:\\.[a-z0-9-]{1,63}){0,6}\\.[a-z]{2,24}\\b",
      "phone": "(?<!\\d)(?:\\+?1[\\s.-]?)?(?:\\(\\d{3}\\)|\\d{3})[\\s.-]?\\d{3}[\\s.-]?\\d{4}(?!\\d)",
      "clinical": "\\b(?:symptoms?|diagnos(?:is|es|ed|tic)|patients?|treatments?|treating|medications?|meds?|prescriptions?|rx|refills?|dosage|doses?|surgery|allerg(?:y|ies)|pain|fever|rash|headaches?|migraine[s]?|seizures?|epilepsy|pregnan(?:t|cy)|asthma|cancer|depression|diabet(?:es|ic)|insulin|blood\\s+(?:pressure|sugar|test)|lab\\s+(?:result|test)s?|test\\s+results?|mri|biopsy|medical\\s+(?:history|record|condition)s?|health\\s+(?:condition|history)|therapy|hospitalized|doctor|appointment[s]?)\\b",
      "field": "^(?:(?:your|my|patient|current|describe|primary|medical)\\s+){0,2}(?:symptoms?|diagnos(?:is|es)|medications?|prescriptions?|allerg(?:y|ies)|conditions?|medical\\s+history|health\\s+history|treatments?|illness|dosage|meds)[\\s*:#.]*$"
    }
  };
  const compile = source => new RegExp(source, 'iu');
  const direct = rules.standalone.map(rule => ({
    id: rule.id, field: compile(rule.field), pattern: compile(rule.pattern)
  }));
  const combined = rules.combined;
  const email = compile(combined.email);
  const phone = compile(combined.phone);
  const clinical = compile(combined.clinical);
  const clinicalField = compile(combined.field);
  const labels = Object.freeze(Object.fromEntries([
    ...rules.standalone.map(({ id, label }) => [id, label]),
    [combined.id, combined.label],
    ['attachment', 'File contents cannot be checked'],
    ['limit', 'Too much text to check'],
    ['unsupported', 'The form could not be fully checked']
  ]));
  function result(...reasons) {
    return Object.freeze({ blocked: reasons.length !== 0, reasons: Object.freeze(reasons) });
  }

  function normalize(value) {
    return value.normalize('NFKC')
      .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu, '')
      .replace(/[\u2010-\u2015\u2212]/gu, '-');
  }

  // Input is a string or an array of {value: string, field?: string}.
  // Only reason codes leave the scanner. No matches or snippets are returned.
  function scan(input) {
    const entries = typeof input === 'string' ? [{ value: input }] : input;
    if (!Array.isArray(entries)) return result('unsupported');
    if (entries.length > rules.maxEntries) return result('limit');
    const hits = new Set();
    let size = 0, hasContact = false, hasClinical = false;
    for (const entry of entries) {
      if (!entry || typeof entry.value !== 'string') return result('unsupported');
      const field = entry.field ?? '';
      if (typeof field !== 'string') return result('unsupported');
      size += entry.value.length + field.length;
      if (size > rules.maxCharacters) return result('limit');
      const value = normalize(entry.value).trim();
      if (!value) continue;
      const names = normalize(field).split('\n').map(name => name
        .replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_.[\]-]/g, ' ').trim());
      for (const rule of direct) {
        if (names.some(name => rule.field.test(name)) || rule.pattern.test(value)) hits.add(rule.id);
      }
      hasContact ||= email.test(value) || phone.test(value);
      hasClinical ||= clinical.test(value) || names.some(name => clinicalField.test(name));
    }
    if (hasContact && hasClinical) hits.add(combined.id);
    return result(...hits);
  }

  // Do not use FormData here. Constructing it can fire a host formdata listener.
  function check(form, submitter) {
    try {
      const entries = [];
      // The native getter survives an input named "elements".
      const getter = Object.getOwnPropertyDescriptor(root.HTMLFormElement.prototype, 'elements').get;
      const controls = getter.call(form);
      if (controls.length > rules.maxEntries) return result('limit');
      for (const control of controls) {
        const tag = control.localName, type = control.type;
        if (control.matches(':disabled') || tag === 'fieldset' || tag === 'output') continue;
        if (!['input', 'textarea', 'select', 'button'].includes(tag)) return result('unsupported');
        if (type === 'reset' || type === 'button' || (type === 'submit' && control !== submitter)) continue;
        if ((type === 'radio' || type === 'checkbox') && !control.checked) continue;
        if (type === 'file') {
          if (control.files.length) return result('attachment');
          continue;
        }
        if (type === 'password' && control.value) return result('unsupported');
        const field = [control.name, control.id, control.getAttribute('aria-label'),
          control.getAttribute('autocomplete'), ...Array.from(control.labels || [], label => label.textContent)]
          .filter(Boolean).join('\n');
        if (tag === 'select') {
          for (const option of control.selectedOptions) {
            if (entries.length >= rules.maxEntries) return result('limit');
            entries.push({ field, value: option.value });
          }
        } else {
          entries.push({ field, value: control.value });
        }
      }
      return scan(entries);
    } catch {
      return result('unsupported');
    }
  }

  const handlers = new WeakMap();
  const notices = new WeakMap();
  function attach(form, onBlock) {
    if (!(form instanceof root.HTMLFormElement)) throw new TypeError('Expected a form');
    if (onBlock !== undefined && typeof onBlock !== 'function') throw new TypeError('Expected a function');
    handlers.set(form, onBlock);
    return () => handlers.delete(form);
  }
  function intercept(event) {
    const form = event.target;
    if (!(form instanceof root.HTMLFormElement)) return;
    if (!handlers.has(form) && !root.Element.prototype.hasAttribute.call(form, 'data-phi-guard')) return;
    const verdict = check(form, event.submitter);
    const notice = notices.get(form);
    if (!verdict.blocked) {
      if (notice) notice.remove();
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    const onBlock = handlers.get(form);
    if (onBlock) return onBlock(verdict);
    const alert = notice || root.document.createElement('p');
    alert.setAttribute('role', 'alert');
    alert.tabIndex = -1;
    alert.textContent = 'Submission stopped. Review these items before trying again. ' +
      verdict.reasons.map(id => labels[id]).join(', ') + '.';
    root.Node.prototype.appendChild.call(form, alert);
    notices.set(form, alert);
    alert.focus();
  }

  const api = Object.freeze({ scan, check, attach, labels });
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root.document) {
    root.PhiFormGuard = api;
    root.addEventListener('submit', intercept, true);
  }
})(globalThis);
