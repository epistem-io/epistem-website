import {
  A,
  Address,
  P,
  PRIVACY_PATH,
  SectionHeading,
  Ul,
} from "@/components/legal/legal-layout";

// English text of the Terms of Service, word for word from
// Epistem_ToS_Privacy_Policy_v3.docx, Part One. This is the reference version;
// content.id.tsx is its Indonesian translation and must keep the same structure.

// Section titles, in order. The headings in the text and the table of contents
// are both built from this list.
export const SECTIONS = [
  "General Information",
  "Your Content and Data",
  "Third-Party Content and Services",
  "Intellectual Property",
  "Acceptable Use and Termination",
  "Disclaimers",
  "Miscellaneous",
  "Contact",
] as const;

function H3({ n }: { n: number }) {
  return <SectionHeading n={n} title={SECTIONS[n - 1]} />;
}

export function Body() {
  return (
    <>
      <P>
        Welcome to the Epistem website. This Terms of Service
        (“Terms”) govern your (“You”, “Your”) access to and use of the
        Epistem (Evolving Participatory Information System for
        Nature-based Climate Solutions) website, applications, and
        related services, including Luma (Land Use Mapping for All) and
        Rona (Repository for Open-source laNd use Analysis)
        (collectively, the “Services”), made available at{" "}
        <A href="https://epistem.io">epistem.io</A>. By creating an
        account or otherwise using the Services, you agree to be bound by
        these Terms and by our <A href={PRIVACY_PATH}>Privacy Policy</A>,
        which is incorporated into these Terms by reference.
      </P>

      <H3 n={1} />
      <P>
        Epistem is developed and operated by the International Institute
        for Applied Systems Analysis (IIASA), Schlossplatz 1, A-2361
        Laxenburg, Austria (“IIASA”, “we”, “our” or “us”), acting as the
        coordinating entity of the Epistem consortium (the
        “Consortium”), a collaboration among the following independent
        organizations (the “Consortium Members”):
      </P>
      <Ul>
        <li>
          IIASA — International Institute for Applied Systems Analysis,
          Laxenburg, Austria — Lead / Coordinating Entity
        </li>
        <li>
          Landscape Alliance —{" "}
          <A href="http://www.landscapealliance.org">
            http://www.landscapealliance.org
          </A>{" "}
          — Partner
        </li>
        <li>
          World Resources Institute Indonesia (WRI Indonesia) —{" "}
          <A href="https://wri-indonesia.org">
            https://wri-indonesia.org
          </A>{" "}
          — Partner
        </li>
      </Ul>
      <P>
        Consortium Members other than IIASA contribute data,
        infrastructure, scientific methods, or governance to the Services
        under a separate consortium agreement but are not themselves
        parties to these Terms and do not independently control the
        Services. References in these Terms to “we”, “our” or “us” mean
        IIASA alone, acting on the Consortium’s behalf, unless stated
        otherwise.
      </P>

      <H3 n={2} />
      <P>
        Any files (“Content”) you upload to the Services remain yours.
        By submitting Content, you grant the Consortium a worldwide,
        royalty-free license to host, process, and use it solely to
        generate your requested outputs and to operate, secure, and
        improve the Services and, where you elect to make it public, to
        make it visible to other users. You are solely responsible for
        the accuracy, legality, and rights status of anything you submit.
      </P>

      <H3 n={3} />
      <P>
        The Services rely on open remote-sensing infrastructure and
        third-party sites or resources, including Google Earth Engine,
        whose use is subject to the{" "}
        <A href="https://earthengine.google.com/terms/">
          Google Earth Engine Terms of Services
        </A>
        . Each underlying dataset carries its own license and
        restrictions; you are responsible for reviewing dataset-level
        metadata and complying with those licenses before redistributing
        or publishing derived outputs.
      </P>
      <P>
        When using the Services you may be exposed to user submissions
        and other third-parties content (“non-Consortium content”) which
        are subject to their respective terms and conditions, and some of
        this content may be inaccurate, offensive, indecent, or otherwise
        objectionable. We do not endorse any non-Consortium content.
        Under no circumstances will IIASA be liable for or in connection
        with the non-Consortium content, including for any inaccuracies,
        errors, or omissions in any non-Consortium content, any
        intellectual property infringement with regard to any
        non-Consortium content, or for any loss or damage of any kind
        incurred as a result of the use of any non-Consortium content.
      </P>

      <H3 n={4} />
      <P>
        Except as expressly stated in these Terms, these Terms do not
        grant either party any rights, implied or otherwise, to the
        other’s content or intellectual property. As between the parties,
        you own all intellectual property rights in your Content (see
        Your Content and Data, above), and the Consortium owns all
        intellectual property rights in the Services, including their
        underlying software and design.
      </P>

      <H3 n={5} />
      <P>
        Do not misuse the Services or submit unlawful or infringing
        content. We may suspend or terminate access for violation of
        these Terms; you may stop using the Services and request account
        deletion at any time.
      </P>

      <H3 n={6} />
      <P>
        The services and all data, maps, and assessments are provided
        “as is” without warranties of any kind, whether express or
        implied, including accuracy, fitness for a particular purpose, or
        non-infringement. Map outputs are decision-support tools and do
        not substitute for field verification or legal surveys. Neither
        Epistem nor the Consortium make any warranty that the Services
        will be error free, or that access thereto will be continuous or
        uninterrupted. You understand that you download from, or
        otherwise obtain content or services through, the Services at
        your own discretion and risk.
      </P>

      <H3 n={7} />
      <P>
        These Terms are governed by the laws of Austria, without regard
        to conflict-of-laws principles, and disputes shall be subject to
        the competent courts of Austria of that jurisdiction, except
        where mandatory consumer-protection law in your country of
        residence requires otherwise.
      </P>
      <P>
        We may update these Terms from time to time. Material changes
        will be notified through the Services or by email before they
        take effect. Continued use after the effective date constitutes
        acceptance.
      </P>

      <H3 n={8} />
      <P>
        If you have any questions about our Terms of Service, do not
        hesitate to contact us at{" "}
        <A href="mailto:contact@epistem.io">contact@epistem.io</A>.
      </P>
      <Address />
    </>
  );
}
