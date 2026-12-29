import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How VYQOUR collects, uses, stores and protects personal information.',
};

export default function Page() {
  return (
    <div className="container-px py-10 md:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">Legal</p>
      <h1 className="mt-2 text-3xl font-medium md:text-4xl">Privacy Policy</h1>
      <div className="prose-invert-custom mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>Last updated: December 2026</p>
        <p>
          This Privacy Policy explains how VYQOUR (&quot;VYQOUR&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) collects, uses,
          shares and protects personal information when you visit our website, create an account,
          contact us or place an order in India. We handle personal information for specific
          business purposes and in accordance with applicable law, including the Digital Personal
          Data Protection Act, 2023.
        </p>

        <h2 className="text-white text-lg font-medium">1. Information we collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Account details:</strong> name, email address, phone number and account credentials (passwords are stored only in encrypted form). If you sign in with Google, we receive your name, email address and profile picture from Google.</li>
          <li><strong className="text-white">Order details:</strong> products and variants ordered, order history, delivery address, billing details where applicable, and order value.</li>
          <li><strong className="text-white">Payment details:</strong> payment status, transaction reference and related payment information. Card, UPI and banking credentials are handled by the payment service provider; VYQOUR does not ask you to send these credentials to us.</li>
          <li><strong className="text-white">Support communications:</strong> information and attachments you provide when contacting customer support or raising a grievance.</li>
          <li><strong className="text-white">Consent records:</strong> what you agreed to (for example our Terms and this Policy, or marketing emails), which version, and when.</li>
          <li><strong className="text-white">Technical and usage information:</strong> information such as IP address, browser/device details, security logs and website interactions where collected by our website or service providers.</li>
        </ul>

        <h2 className="text-white text-lg font-medium">2. Why we use your information</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Create and manage your account and provide requested website features.</li>
          <li>Accept, process, manufacture/fulfil, ship and deliver your orders, including sharing necessary delivery information with our fulfilment and courier partners.</li>
          <li>Process payments, refunds, cancellations and payment-related enquiries through our payment service provider.</li>
          <li>Send order confirmations, delivery updates, service messages and responses to support requests.</li>
          <li>Protect the website, prevent fraud, investigate misuse and maintain business, tax and accounting records.</li>
          <li>Improve our products and services.</li>
          <li>Send promotional emails about new drops and offers, <strong className="text-white">only if you chose to receive them</strong> (the optional box at signup or the newsletter form). You can opt out at any time.</li>
        </ul>

        <h2 className="text-white text-lg font-medium">3. When we share information</h2>
        <p>We share only the information reasonably needed for the relevant purpose, including with:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Payment providers, including Razorpay:</strong> to process payments and eligible refunds.</li>
          <li><strong className="text-white">Fulfilment and delivery partners, including Qikink and its courier partners where applicable:</strong> to prepare, dispatch and deliver orders and provide tracking. They receive your name, delivery address, phone number and the items ordered.</li>
          <li><strong className="text-white">Technology providers that operate our website:</strong> website hosting and security (Cloudflare), application server (Render), database (Neon), image storage (Cloudinary), email delivery (Resend) and Google when you choose to sign in with Google. They process data on our behalf to run the service.</li>
          <li><strong className="text-white">Authorities and professional advisers:</strong> where disclosure is required by law or reasonably necessary to establish, exercise or defend legal claims.</li>
        </ul>
        <p>We do not sell your personal information to third parties for their independent marketing.</p>

        <h2 className="text-white text-lg font-medium">4. Payments</h2>
        <p>
          Online payments are processed by the payment provider shown at checkout. Your payment
          provider may collect and process payment credentials under its own terms and privacy
          policy. VYQOUR receives transaction and payment-status information needed to confirm
          orders, provide support and process refunds.
        </p>

        <h2 className="text-white text-lg font-medium">5. Cookies and similar technologies</h2>
        <p>
          The website may use essential cookies or similar technologies for functions such as
          account sessions, security and cart operation. If optional analytics or advertising
          technologies are enabled, we will provide appropriate information and choices as required
          by applicable law. You can also manage cookies through your browser, although disabling
          essential cookies may affect website functionality.
        </p>

        <h2 className="text-white text-lg font-medium">6. Data security</h2>
        <p>
          We use reasonable technical and organisational safeguards intended to protect personal
          information against unauthorised access, loss, misuse or alteration. No internet
          transmission or storage system can be guaranteed to be completely secure. If a personal
          data breach occurs, we will take appropriate steps and inform affected customers and the
          Data Protection Board of India as required by applicable law.
        </p>

        <h2 className="text-white text-lg font-medium">7. How long we keep information</h2>
        <p>
          We keep your account details while your account is active. If you delete your account, we
          remove your profile, phone number, wishlist, cart, notifications and saved addresses that
          are not tied to an order. We keep records of past orders, including the delivery address
          used, only for as long as tax, accounting and consumer-protection law requires, or to
          resolve disputes, and we do not use them for anything else. Technical copies of order
          details exchanged with our fulfilment partner (such as request logs and delivery-status
          messages) are cleared automatically after 30 to 90 days, and straight away for finished
          orders when you delete your account. When information is no longer required, we delete
          or de-identify it.
        </p>

        <h2 className="text-white text-lg font-medium">8. Your rights and how to use them</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-white">Access:</strong> download a copy of your data in Account → Settings → &quot;Download my data&quot;.</li>
          <li><strong className="text-white">Correction:</strong> update your name, phone number and saved addresses in your account at any time, or write to us.</li>
          <li><strong className="text-white">Erasure:</strong> delete your account in Account → Settings. Records we must keep by law are described in section 7.</li>
          <li><strong className="text-white">Withdraw consent:</strong> you can withdraw consent as easily as you gave it. To stop promotional emails, write to us at the address below. Withdrawal does not affect processing already carried out lawfully.</li>
          <li><strong className="text-white">Nominate someone:</strong> you may nominate another person to exercise these rights for you if you die or become unable to do so.</li>
          <li><strong className="text-white">Grievance:</strong> raise a complaint with our Grievance Officer using the{' '}
            <a href="/grievance-redressal" className="text-primary-glow underline">Grievance Redressal</a> page. If it is not resolved, you may approach the Data Protection Board of India as provided by law.</li>
        </ul>
        <p>
          Send privacy requests to{' '}
          <a href="mailto:support@vyqour.com" className="text-primary-glow underline">
            support@vyqour.com
          </a>
          . Please describe your request and provide enough information for us to verify it. Do not
          email passwords, full card numbers or UPI PINs.
        </p>

        <h2 className="text-white text-lg font-medium">9. Children</h2>
        <p>
          Our website is not intended for independent use by children under 18. A person under 18
          should use the website and place orders only with the involvement and permission of a
          parent or lawful guardian. We do not knowingly collect children&apos;s personal data without
          the verifiable parental consent required by applicable law, and we do not track or send
          targeted advertising to children. If you believe a child has given us their data, write to
          us and we will delete it.
        </p>

        <h2 className="text-white text-lg font-medium">10. Third-party websites</h2>
        <p>
          Our website may link to third-party websites or services. Their privacy practices are
          governed by their own policies, and we encourage you to review those policies before
          providing information to them.
        </p>

        <h2 className="text-white text-lg font-medium">11. Changes to this policy</h2>
        <p>
          We may update this policy when our practices or applicable law change. The revised policy
          will be published on this page with an updated date, and we will ask for your consent
          again where the law requires it.
        </p>

        <h2 className="text-white text-lg font-medium">12. Contact</h2>
        <p>
          For privacy questions or requests, contact VYQOUR at{' '}
          <a href="mailto:support@vyqour.com" className="text-primary-glow underline">
            support@vyqour.com
          </a>
          . For a consumer complaint, you may also use our{' '}
          <a href="/grievance-redressal" className="text-primary-glow underline">Grievance Redressal</a>{' '}
          page.
        </p>
      </div>
    </div>
  );
}
