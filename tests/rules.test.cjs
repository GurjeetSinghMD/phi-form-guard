'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { scan } = require('../phi-form-guard.js');
const field = (field, value = 'fictional') => ({ field, value });
const entries = (...values) => values.map(value => field('message', value));
const examples = {
  ssn: ['000-00-0000', '000 00 0000', '000000000', 'SSN 000.00.0000', '０００‐００‐００００',
    [field('socialSecurityNumber')], [field('ssn')]],
  dob: ['DOB: 2000-01-01', 'D.O.B. 1/1/00', 'My date of birth is January 1, 2000.',
    'Born on 01 Jan 2000', 'birthdate 01012000', 'D\u200bOB 1.1.2000', 'Birthday = 1-1-2000',
    [field('patient_date_of_birth')], [field('bday-month')], [field('dateOfBirth')], [field('client[DOB]')]],
  mrn: ['mrn: DEMO-0042', 'MRN is TEST-000', 'medical record no. 0000', 'Medical record number 000',
    'Chart # 000', 'MRN000000', 'MRN: ABC 000', 'Patient ID # DEMO000', 'm\u200brn: 000',
    [field('medicalRecordNumber')], [field('Patient MRN')]],
  insurance: ['Insurance ID: MOCK-0007', 'member ID # DEMO00', 'Insurance policy no. 000',
    'health plan number: TEST-000', 'subscriber ID: EX000', 'Medicare # 000', 'Medicaid ID: DEMO-000',
    'Member # 000', 'Group # 000', 'Policy # 000', 'Member ID: ABC 000', 'insurance: A000',
    [field('insuranceMemberId')], [field('policy_number')], [field('subscriberId')]],
  contactClinical: ['demo@example.invalid symptoms', 'Call +1 (202) 555-0142 about my Rx.',
    'medication at 202.555.0142', 'MRI results 2025550142', 'test+mock@example.invalid migraine',
    entries('demo@example.invalid', 'I have a headache.'), entries('Prescription refill', '202-555-0142'),
    [field('symptoms', 'example'), field('email', 'demo@example.invalid')],
    entries('Fever', 'demo@example.invalid'), 'patient 1-202-555-0142', '202 555 0142 lab results'],
  allow: ['', 'When do you open?', 'Are you accepting new patients?', 'Do you accept insurance?',
    'Is the office open 1/1/2000?', 'A package with tracking #DEMO0000', 'demo@example.invalid',
    '202-555-0142', 'Call 202-555-0142 about your hours.', 'How do I find my MRN?',
    'My reference code is DEMO000000000', 'How do I update a member ID?', 'I have a migraine.',
    'Please omit SSN, DOB and MRN.', 'Our group has 300 members.', 'Schedule for 2000-01-01',
    [field('No SSN, MRN or DOB')], [field('Message (no patient information)', 'demo@example.invalid')],
    [field('dob', ' '), field('medical_record_number', '')], 'a'.repeat(32768)],
  limit: ['a'.repeat(32769), Array(257).fill(field('name'))],
  unsupported: [null, {}, [null], [field('message', 1)], [field(2, 'example')]]
};
for (const [id, cases] of Object.entries(examples)) cases.forEach((sample, index) => {
  test(id + ' example ' + (index + 1), () => assert.deepEqual(scan(sample),
    {blocked: id !== 'allow', reasons: id === 'allow' ? [] : [id]}));
});
test('multiple reasons are unique, contain no input and reset between calls', () => {
  const v = scan('MRN: TEST000. MRN: TEST001. DOB: 2000-01-01. 000-00-0000.');
  assert.deepEqual(v, {blocked: true, reasons:['ssn','dob','mrn']});
  assert.ok(Object.isFrozen(v) && Object.isFrozen(v.reasons));
  assert.equal(scan('Office hours').blocked, false);
});
test('one-file build and offline demo match the JSON rules', () => {
  const src = readFileSync(require.resolve('../phi-form-guard.js'),'utf8');
  const demo = readFileSync(require.resolve('../demo.html'),'utf8');
  assert.deepEqual(JSON.parse(src.match(/const rules = (\{[\s\S]*?\n  \});/)[1]), require('../rules.json'));
  assert.ok(demo.includes('<script>' + src + '</script>'));
});
test('standalone distribution retains the full MIT notice', () => {
  const license = readFileSync(require.resolve('../LICENSE'), 'utf8').replaceAll('\r\n', '\n').trimEnd();
  const src = readFileSync(require.resolve('../phi-form-guard.js'), 'utf8').replaceAll('\r\n', '\n');
  assert.ok(src.startsWith('/*!\n' + license + '\n*/'));
});
