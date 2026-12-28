import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Grievance Redressal',
  description: 'How to raise a grievance with VYQOUR.',
};

// Defaults are the published contact details. Each can be overridden with an
// environment variable on the hosting dashboard. A line is shown only when it
// has a value, so the page never shows placeholder text to customers.
const officerName = process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME || 'Rama Nand Minz';
const officerPhone = process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_PHONE || '+91 8252698447';
const grievanceEmail = process.env.NEXT_PUBLIC_GRIEVANCE_EMAIL || 'support@vyqour.com';
const address =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
  'Near Light House Project, Sector 1, Dhurwa, Ranchi, Jharkhand 834004';
const legalName = process.env.NEXT_PUBLIC_BUSINESS_LEGAL_NAME;
const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE;

export default function GrievanceRedressalPage() {
  const rows: Array<[string, string | undefined]> = [
    ['Name', officerName],
    ['Designation', 'Grievance Officer'],
    ['Business', 'VYQOUR (online store)'],
    ['Legal business name', legalName],
    ['Business address', address],
    ['Grievance email', grievanceEmail],
    ['Grievance Officer phone', officerPhone],
    ['Customer care email', 'support@vyqour.com'],
    ['Customer care phone', supportPhone],
  ];

  return (
    <div className="container-px py-10 md:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
        Customer Support
      </p>
      <h1 className="mt-2 text-3xl font-medium md:text-4xl">Grievance Redressal</h1>

      <div className="prose-invert-custom mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>Last updated: December 2026</p>
        <p>
          VYQOUR is committed to addressing customer concerns fairly and promptly. If you are not
          satisfied with the response from our regular customer support team, you may raise a
          grievance with the Grievance Officer using the contact details below. This includes
          concerns about how your personal data is handled.
        </p>

        <h2 className="text-white text-lg font-medium">Grievance Officer details</h2>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          {rows
            .filter(([, value]) => Boolean(value))
            .map(([label, value]) => (
              <p key={label}>
                <strong className="text-white">{label}:</strong> {value}
              </p>
            ))}
        </div>

        <h2 className="text-white text-lg font-medium">How to submit a grievance</h2>
        <p>
          Send an email to the grievance email address listed above. Include your name, contact
          details, order number (if applicable), a clear description of the issue, and any relevant
          supporting information such as photographs or payment references. Please do not send full
          card numbers, passwords, or other sensitive authentication details.
        </p>

        <h2 className="text-white text-lg font-medium">Acknowledgement and resolution</h2>
        <p>
          We will acknowledge receipt of your complaint within 48 hours, provide you with a copy
          of the complaint as recorded by the Grievance Officer, and redress the complaint within
          one month from the date of receipt, in accordance with applicable consumer protection
          requirements.
        </p>

        <h2 className="text-white text-lg font-medium">Privacy and data requests</h2>
        <p>
          You can download or delete your personal data yourself in Account → Settings. For any other
          request about your personal data, or if you are not satisfied with our response, write to
          the grievance email above. If your complaint about personal data is still unresolved, you
          may approach the Data Protection Board of India as provided under the Digital Personal
          Data Protection Act, 2023.
        </p>

        <h2 className="text-white text-lg font-medium">Other support</h2>
        <p>
          For routine order, delivery, return, or product questions, you can also visit our{' '}
          <a href="/contact" className="text-primary-glow underline">Contact</a> page. This does not
          prevent you from raising a formal grievance with the Grievance Officer.
        </p>
      </div>
    </div>
  );
}
