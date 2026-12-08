import {
  A,
  Address,
  P,
  TERMS_PATH,
  SectionHeading,
  Ul,
  sectionId,
} from "@/components/legal/legal-layout";

// English text of the Privacy Policy, word for word from
// Epistem_ToS_Privacy_Policy_v3.docx, Part Two. This is the reference version;
// content.id.tsx is its Indonesian translation and must keep the same structure.

// Section titles, in order. The headings in the text and the table of contents
// are both built from this list.
export const SECTIONS = [
  "Who Controls Your Data",
  "Scope",
  "Types of Information We Collect",
  "Cookies",
  "How We Use Your Data",
  "Disclosure of Information",
  "International Transfers",
  "Data Retention",
  "Legal Age",
  "Your Rights",
  "Changes to This Policy",
  "Contact",
] as const;

function H3({ n }: { n: number }) {
  return <SectionHeading n={n} title={SECTIONS[n - 1]} />;
}

export function Body() {
  return (
    <>
      <H3 n={1} />
      <P>
        For data protection purposes, the controller of your personal
        data is IIASA (Schlossplatz 1, A-2361 Laxenburg, Austria) (“we”,
        “our”, “us”), acting as coordinating entity of the Epistem
        consortium described in{" "}
        <A href={`${TERMS_PATH}#${sectionId(1)}`}>
          Part One, General Information
        </A>
        . You can reach our Data Protection contact point at{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>
        .
      </P>
      <P>
        Landscape Alliance and WRI Indonesia are not joint controllers of
        your data under Article 26 GDPR. Depending on the activity, they
        act as our processors — under our instructions and a data
        processing agreement — when supporting scientific validation,
        local implementation, or funder reporting (see Section 6,
        Disclosure of Information); or, only in relation to separate open
        datasets they publish themselves outside the Services, as
        independent controllers under their own privacy terms.
      </P>

      <H3 n={2} />
      <P>
        This Policy explains what personal data we collect through the
        Services described in <A href={TERMS_PATH}>Part One</A>, why we
        collect it, and your
        rights over it. It applies wherever you access the Services.
      </P>

      <H3 n={3} />
      <P>
        We collect: (a) account details you provide (name, email,
        organization, country); (b) mapping data you upload or create
        (training points, polygons, files); (c) observation data you
        submit, including photos, notes, and geolocation; and (d) basic
        technical data (IP address, browser/device type, and cookies)
        collected automatically when you use the Services.
      </P>
      <P>
        Observation data you submit through the Services may
        inadvertently include images or details of identifiable
        individuals, vehicle registration plates, or similar sensitive
        details. We do not intentionally collect special category
        personal data (such as health, biometric, or similarly sensitive
        data) through the Services. Please avoid including identifiable
        people, license plates, or other sensitive personal details in
        your observations; if such data is submitted, we will remove it
        on request.
      </P>

      <H3 n={4} />
      <P>
        We use strictly necessary cookies (for example, to keep you
        signed in and keep the Services secure); these do not require
        consent because they are essential to operating the Services.
        Where we use optional analytics cookies to understand how the
        Services are used, we do so only with your consent, which you may
        withdraw at any time through your browser or cookie settings.
        Analytics cookies, where used, are retained for up to two years
        from your last visit (the Google Analytics default). See the list
        below for further detail.
      </P>
      <Ul>
        <li>
          Language preference (NEXT_LOCALE): strictly necessary.
          Remembers the language you chose on epistem.io; a session
          cookie that is removed when you close your browser.
        </li>
        <li>
          Analytics (Google Analytics: _ga and {"_ga_<ID>"}): optional.
          Measure how the website is used; retained for up to two years
          from your last visit.
        </li>
        <li>
          Sign-in and saved work: Luma keeps you signed in through your
          browser’s session storage rather than a cookie; it is cleared
          when you close the tab, and the sign-in token expires after 24
          hours. Luma also saves your work in progress in your browser’s
          local storage, where it stays until it is cleared.
        </li>
        <li>
          Spam protection: the contact form uses Google reCAPTCHA, and
          Google may set its own cookies for this purpose under Google’s
          privacy policy.
        </li>
      </Ul>

      <H3 n={5} />
      <Ul>
        <li>
          Provide the Services and generate your outputs and operate your
          account — Article 6(1)(b) GDPR (performance of our contract
          with you).
        </li>
        <li>
          Maintain platform security and prevent unauthorized access,
          fraud, or misuse — Article 6(1)(f) GDPR (our legitimate
          interest in keeping the Services secure).
        </li>
        <li>
          Detect, investigate, and resolve technical issues (logging and
          troubleshooting) — Article 6(1)(f) GDPR (our legitimate
          interest in reliable operation).
        </li>
        <li>
          Improve the functionality, performance, and usability of the
          Services based on user interactions and feedback — Article
          6(1)(f) GDPR (our legitimate interest in improving the
          platform).
        </li>
        <li>
          Ensure the scientific quality, accuracy, and reliability of
          mapping outputs — Article 6(1)(f) GDPR (our legitimate interest
          in scientific validation and quality assurance).
        </li>
        <li>
          Respond to your inquiries and provide support — Article 6(1)(b)
          GDPR.
        </li>
        <li>
          With your explicit opt-in consent, send newsletters or research
          updates — Article 6(1)(a) GDPR. You can withdraw this consent
          at any time using the “unsubscribe” link in each communication
          or by contacting us.
        </li>
        <li>
          Produce aggregate, anonymized reporting on Service usage, which
          does not involve identifiable personal data.
        </li>
      </Ul>

      <H3 n={6} />
      <P>
        Landscape Alliance and WRI Indonesia may process data on our
        behalf under data processing agreements consistent with Article
        28 GDPR and these Terms, limited to what is necessary for their
        role (e.g., scientific validation, local implementation support,
        funder reporting).
      </P>
      <P>
        We use third-party computing and hosting infrastructure,
        including Google Earth Engine, to run classification and
        analysis. Where these providers process personal data on our
        behalf, they do so under contractual data processing agreements
        consistent with Article 28 GDPR and our instructions — not merely
        under their own general terms.
      </P>
      <P>
        Categories of recipients of your personal data include:
        infrastructure and hosting providers (e.g., Google Cloud / Google
        Earth Engine); authentication providers; email and communication
        service providers; and the consortium partners described above.
      </P>
      <P>
        We may disclose data where required by law, to protect the
        rights, safety, or property of the Consortium or others, or in
        connection with a bona fide reorganization or transfer of the
        Services (in which case we will notify you).
      </P>
      <P>We do not sell your personal data.</P>

      <H3 n={7} />
      <P>
        Because IIASA (Austria), Landscape Alliance (Indonesia), WRI
        Indonesia (Indonesia), and infrastructure providers operate in
        multiple countries, your data may be transferred outside your
        country of residence, including to countries with different data
        protection standards.
      </P>
      <P>
        For transfers from the EEA to countries the European Commission
        has not recognized as providing an adequate level of data
        protection — including Indonesia — we rely on Standard
        Contractual Clauses (SCCs) approved by the European Commission as
        our data transfer safeguard. Where a recipient country benefits
        from an EU adequacy decision, we rely on that decision instead.
      </P>

      <H3 n={8} />
      <P>
        We retain personal data only as long as necessary for the
        purposes described in this Policy:
      </P>
      <Ul>
        <li>
          Account records: retained while your account is active.
          Accounts are not closed or deleted automatically and no fixed
          retention period currently applies; your account record and the
          projects saved under it are kept until you ask us to delete
          them (see Section 10, Your Rights).
        </li>
        <li>
          Support communications: messages sent through the contact form
          are stored and forwarded by email to the Epistem team. No fixed
          retention period currently applies; they are kept until you ask
          us to delete them.
        </li>
        <li>
          Technical and log data: application error logs are kept with no
          fixed retention period, as no automatic deletion currently
          applies. Server logs are kept for the log retention period of
          our hosting platform.
        </li>
      </Ul>
      <P>
        When you ask us to delete your data, it is deleted or fully
        anonymized.
      </P>

      <H3 n={9} />
      <P>
        There is no age restriction for the use of the Services. The
        Services are not directed specifically at children, and we do not
        verify user age at registration. Where a child under the age at
        which they can independently consent to information society
        services under applicable law (16 under the GDPR, unless a lower
        age not below 13 applies in your country) uses the Services, we
        process their personal data only with the consent of a parent or
        legal guardian, in line with Article 8 GDPR. If you believe a
        child has provided us with personal data without appropriate
        consent, please contact us at{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>{" "}
        so we can address it.
      </P>

      <H3 n={10} />
      <P>
        Depending on the applicable data protection law governing the
        relevant processing activity, you may have the right to: access,
        correct, delete, restrict, or object to processing of your
        personal data; receive a portable copy of your data; withdraw
        consent at any time where processing is based on consent, without
        affecting the lawfulness of processing before withdrawal; object
        to direct marketing; and, where applicable, not be subject to a
        decision based solely on automated processing, including
        profiling, that produces legal or similarly significant effects
        on you.
      </P>
      <P>
        You also have the right to lodge a complaint with a supervisory
        authority. As IIASA is based in Austria, our competent
        supervisory authority is the Austrian Data Protection Authority,
        Barichgasse 40-42, 1030 Vienna, Austria (phone: +43 1 52 152-0,
        email: <A href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</A>).
      </P>
      <P>
        To exercise these rights, contact our Data Protection contact
        point at{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>
        . We will respond within the timeframe required by applicable law
        (generally within one month under the GDPR).
      </P>

      <H3 n={11} />
      <P>
        We may update this Policy from time to time. Material changes
        will be notified through the Services or by email before they
        take effect. The date of the current version is set out at the
        top of this document (“Last revised”).
      </P>

      <H3 n={12} />
      <P>
        If you have any questions about our Privacy Policy, do not
        hesitate to contact us at{" "}
        <A href="mailto:contact@epistem.io">contact@epistem.io</A>.
      </P>
      <Address />
    </>
  );
}
