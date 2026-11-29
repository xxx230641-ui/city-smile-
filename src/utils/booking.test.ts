import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  isValidPhoneNumber,
  normalizePhoneDigits,
  validateBookingForm,
} from './booking';

test('normalizePhoneDigits converts Arabic-Indic digits and strips spaces', () => {
  assert.equal(normalizePhoneDigits('٠٧٨٠ ٢٥٠ ٥٠٥'), '0780250505');
  assert.equal(normalizePhoneDigits('+967 780-250-505'), '+967780250505');
});

test('isValidPhoneNumber validates Yemeni and international phone formats', () => {
  assert.equal(isValidPhoneNumber('780250505'), true);
  assert.equal(isValidPhoneNumber('+967 780 250 505'), true);
  assert.equal(isValidPhoneNumber('٠١٢٣٤٥٦٧'), true);
  assert.equal(isValidPhoneNumber('123'), false);
  assert.equal(isValidPhoneNumber('abc'), false);
});

test('validateBookingForm flags missing required fields and past dates', () => {
  const errors = validateBookingForm(
    {
      fullName: 'A',
      phone: '12',
      service: '',
      preferredDate: '2026-01-01',
      notes: '',
    },
    'ar',
    '2026-11-29'
  );

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.preferredDate);
});

test('validateBookingForm passes with valid inputs', () => {
  const errors = validateBookingForm(
    {
      fullName: 'أحمد محمد',
      phone: '771234567',
      service: 'consultation',
      preferredDate: '2026-12-01',
      notes: 'فحص دوري',
    },
    'ar',
    '2026-11-29'
  );

  assert.deepEqual(errors, {});
});

test('buildWhatsAppBookingUrl encodes clinic number and details cleanly', () => {
  const url = buildWhatsAppBookingUrl(
    {
      fullName: 'Sara Ali',
      phone: '771 234 567',
      service: 'consultation',
      preferredDate: '2026-12-05',
      notes: 'Morning slot preferred',
    },
    'en'
  );

  assert.ok(url.startsWith('https://wa.me/967780250505?text='));
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.match(decoded, /Sara Ali/);
  assert.match(decoded, /771234567/);
  assert.match(decoded, /Dental Checkup & Consultation/);
  assert.match(decoded, /2026-12-05/);
});
