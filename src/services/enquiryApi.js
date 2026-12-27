/**
 * Business Enquiry validation and submission module.
 *
 * NOTE: This static corporate website currently uses a frontend-only
 * demonstration mode because no backend API server is configured.
 * See `submitEnquiryDemo` below for where to wire a real API endpoint.
 */

export const SERVICE_OPTIONS = [
  'Solid Waste Management',
  'Garbage Removal & Transportation',
  'Manpower Supply',
  'General Business Enquiry',
];

export function validateEnquiryForm(values) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const companyName = values.companyName.trim();
  if (companyName && companyName.length < 2) {
    errors.companyName = 'Company or organization name looks too short.';
  }

  const rawPhone = values.phone.trim();
  const digitsOnly = rawPhone.replace(/\D/g, '');
  const normalizedPhone =
    digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

  if (!rawPhone) {
    errors.phone = 'Please enter a valid contact phone number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedPhone) && (digitsOnly.length < 10 || digitsOnly.length > 15)) {
    errors.phone = 'Enter a valid 10-digit mobile number or international phone number.';
  }

  const email = values.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (!values.service) {
    errors.service = 'Please select the service you require.';
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Please provide brief details about your requirement.';
  } else if (message.length < 10) {
    errors.message = 'Please enter at least 10 characters describing your requirement.';
  }

  return errors;
}

export async function submitEnquiryDemo(payload) {
  /**
   * API INTEGRATION POINT:
   * Replace this simulated delay with a real backend POST request when ready:
   *
   * const response = await fetch(import.meta.env.VITE_ENQUIRY_API_URL || '/api/enquiries', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify(payload),
   * });
   * if (!response.ok) throw new Error('Unable to submit enquiry.');
   * return await response.json();
   */
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    mode: 'frontend-demo',
    referenceId: `JK-${Date.now().toString().slice(-6)}`,
    receivedAt: new Date().toISOString(),
    payload,
  };
}
