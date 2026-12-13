export interface InquiryFormData {
  name: string;
  businessName: string;
  service: string;
  projectDetails: string;
}

export type InquiryFormErrors = Partial<Record<keyof InquiryFormData, string>>;

export interface ValidationResult {
  valid: boolean;
  errors: InquiryFormErrors;
}

export function validateInquiryForm(
  data: InquiryFormData,
  allowedServices: readonly string[]
): ValidationResult {
  const errors: InquiryFormErrors = {};

  const trimmedName = data.name.trim();
  const trimmedBusiness = data.businessName.trim();
  const trimmedService = data.service.trim();
  const trimmedDetails = data.projectDetails.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (trimmedBusiness.length < 2) {
    errors.businessName = 'Please enter your business or store name.';
  }

  if (!trimmedService || !allowedServices.includes(trimmedService)) {
    errors.service = 'Please choose a service from the list.';
  }

  if (trimmedDetails.length < 12) {
    errors.projectDetails = 'Please share a brief overview of your project (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppInquiryUrl(
  phoneDigits: string,
  inquiry?: InquiryFormData
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  if (!inquiry) {
    return `https://wa.me/${cleanDigits}`;
  }

  const lines = [
    `Hi Chandrakant, I'm ${inquiry.name.trim()} from ${inquiry.businessName.trim()}.`,
    `Service interested in: ${inquiry.service.trim()}`,
    `Project details: ${inquiry.projectDetails.trim()}`,
  ];

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoInquiryUrl(
  recipientEmail: string,
  inquiry: InquiryFormData
): string {
  const subject = `Project Inquiry: ${inquiry.service.trim()} — ${inquiry.businessName.trim()}`;
  const bodyLines = [
    `Hi Chandrakant,`,
    ``,
    `Name: ${inquiry.name.trim()}`,
    `Business: ${inquiry.businessName.trim()}`,
    `Service: ${inquiry.service.trim()}`,
    ``,
    `Project Details:`,
    inquiry.projectDetails.trim(),
  ];

  return `mailto:${recipientEmail.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
