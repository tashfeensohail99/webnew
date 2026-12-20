import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Prose, CTASection } from '@/components/ui';
import { site } from '@/lib/site';

/**
 * ⚠️ LAWYER REVIEW REQUIRED BEFORE LAUNCH.
 *
 * What follows is an accurate description of what THIS WEBSITE does. It is
 * statically generated and carries one tracker: the Meta pixel, added on the
 * owner's decision of 14 Dec 2026 (components/MetaPixel.tsx). It has one form, on
 * /book-consultation, described below. Keep this page and that component in step:
 * until that date the page truthfully promised no cookies and no pixels.
 *
 * What it does NOT cover, and a lawyer must supply:
 *   • how the firm handles client data once someone becomes a client (passports,
 *     CNICs, bank statements — the CRM holds all of it)
 *   • retention periods
 *   • the lawful basis / consent posture under Pakistani law (PECA and the draft
 *     data-protection regime), plus GDPR/UK-GDPR exposure via the firm's ~114 UK
 *     contacts and its Canadian office (PIPEDA)
 *   • the named contact for data requests
 *
 * Do not let a designer or a copywriter fill those in. A privacy notice that
 * describes handling the firm does not actually do is worse than none: it is a
 * written, dated misstatement about exactly the data this audience most fears
 * losing.
 */
export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'What this website collects, how we use the Meta pixel, and what happens to your information when you contact us.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy"
        subtitle="Short version: we use the Meta (Facebook) pixel to measure our advertising, so Meta learns which of our pages you visit. If you fill in our form or message us, we receive what you send. Here is the longer version."
      />

      <Prose>
        {/* NOTE FOR THE FIRM (does not render): the client-data-handling, retention and
            data-request sections still need a lawyer's wording before you rely on this
            page for anyone who has become a client. The website-behaviour sections below
            are accurate and safe to publish as-is. */}

        <h2>What this website collects</h2>
        <p>
          We advertise on Facebook and Instagram, and this website carries one tracking tool: the
          Meta pixel. When you open a page, it tells Meta which page you opened and when, along with
          your IP address and details of your browser and device. It also tells Meta when you tap a
          WhatsApp or phone link, and when you send our consultation form. It sets cookies in your
          browser to recognise you on your next visit.
        </p>
        <p>
          Meta can match this to your Facebook or Instagram account. We use it to see which adverts
          work and to show our adverts to people who may need us. We see totals, not a list of who
          visited. Meta also uses the information under{' '}
          <a
            href="https://www.facebook.com/privacy/policy/"
            className="link-underline font-semibold text-accent-500"
            rel="noopener nofollow"
            target="_blank"
          >
            its own privacy policy
          </a>
          .
        </p>
        <p>
          What you type into our form is <strong className="text-ink-900">not</strong> sent to Meta by
          the pixel: not your name, your number or your situation.
        </p>
        <p>
          You can refuse it. Blocking cookies in your browser or using a tracker blocker stops it, and
          this website works just the same. You can also limit how Meta uses activity from other
          websites in the{' '}
          <a
            href="https://accountscenter.facebook.com/info_and_permissions/off_facebook_activity/"
            className="link-underline font-semibold text-accent-500"
            rel="noopener nofollow"
            target="_blank"
          >
            settings of your Facebook or Instagram account
          </a>
          .
        </p>
        <p>
          We also keep our own simple count of visits. It records which page was opened, the kind of
          site you came from (Google or Facebook, for example), your device’s time zone, and whether
          someone tapped the WhatsApp or phone link or sent the form. For a WhatsApp tap it also records
          which button was used. If you followed a link in one of our own posts on another site, it
          also records which post. It sets no cookie, saves nothing
          on your device, keeps no IP address, and cannot tell who you are or recognise you if you
          come back.
        </p>
        <p>
          We use no other analytics or advertising tools. If you choose the light or dark theme, that
          choice is saved in your own browser and is not sent to us. While we have a special offer, your
          browser also remembers the day you last saw our welcome message, so that it appears once a
          day at most. That is not sent to us either.
        </p>
        <p>
          Our hosting provider keeps ordinary server logs, as every web host does. We do not use them
          to identify anyone.
        </p>
        <p>
          A few pages show YouTube videos. The preview picture loads from YouTube’s image server, so
          that request reaches Google. The video itself loads only if you press play, from YouTube’s
          privacy-enhanced address.
        </p>

        <h2>When you use our consultation form</h2>
        <p>
          The form on our{' '}
          <Link href="/book-consultation" className="link-underline font-semibold text-accent-500">
            consultation page
          </Link>{' '}
          sends us what you type: your name and phone number, your email if you give it, where you
          hope to go, what you are asking about, who would be going, how far along you are, whether
          you have been refused before, and anything else you choose to write. We receive nothing
          until you press send.
        </p>
        <p>
          It goes into our client management system so that someone on our team can read it and reply
          to you. The form does not ask for your CNIC or passport.
        </p>

        <h2>When you message us on WhatsApp</h2>
        <p>
          The buttons on this site open WhatsApp on your own phone with a message ready to send. We
          receive nothing until <em>you</em> press send.
        </p>
        <p>
          When you do, WhatsApp delivers it to us — so it passes through Meta, under{' '}
          <a
            href="https://www.whatsapp.com/legal/privacy-policy"
            className="link-underline font-semibold text-accent-500"
            rel="noopener nofollow"
            target="_blank"
          >
            WhatsApp’s own privacy policy
          </a>
          , not ours. We then receive your phone number, your WhatsApp display name, and whatever you
          wrote.
        </p>
        <p>
          Those messages carry a short reference code such as{' '}
          <code>[Ref: WP-7K2M]</code>. It identifies which page or
          button you came from — so the right person answers you, and so we know which pages are useful. It says
          nothing about <em>you</em>. It is not an identifier, and it is not shared with anyone.
        </p>
        <p>
          We keep those conversations so that whoever picks up your case can see what you have
          already told us, rather than making you repeat it.
        </p>
        {/*
          Sourced, not assumed. Meta's WhatsApp Business Platform Cloud API terms (last
          updated 2 Apr 2026) state: "You are the Controller of Company Personal Data and
          Meta Platforms Ireland Limited is the Processor" — and define Company Personal
          Data to include phone numbers, message CONTENT, personal identifiers and message
          metadata. So the firm carries controller responsibility for everything a client
          sends over WhatsApp. Meta is not the backstop here; the firm is.
          https://www.facebook.com/legal/WhatsApp-Business-Platform-Cloud-API

          FOR COUNSEL: the Ireland-vs-Inc. split turns on where the contracting entity is
          "located" (US/Canada/Brazil ⇒ Meta Platforms, Inc.). The Mississauga office may
          change which Meta entity is processor. Also confirm whether any staff use the
          consumer WhatsApp Business App rather than the Cloud API — different terms, and
          this paragraph would not be true of it.
        */}
        <p>
          One thing worth being straight about: under WhatsApp’s own business terms,{' '}
          <strong className="text-ink-900">we are responsible for that conversation, not Meta.</strong>{' '}
          Meta carries the messages; what happens to them afterwards is on us.
        </p>

        <h2>If one of our adverts brought you to us</h2>
        <p>
          When you reach us through an advert on Facebook or Instagram, we tell Meta how far it went:
          that we received your enquiry, that you may qualify, or that you became a client. This helps
          our adverts reach people we can actually help. We send Meta its own reference number for
          your click or form, the step, and the time. We do not send your name, your phone number,
          your documents or what you paid.
        </p>

        <h2>What we will never ask you for here</h2>
        <p>
          Your CNIC or passport, to book a meeting. No legitimate firm needs your identity documents
          before it has spoken to you, and if anyone asks for them up front — us included — that
          alone should give you pause.
        </p>

        {/*
          The honest version of the law, from research dated 2026-07-17:

          Pakistan has NO data protection statute in force. Drafts exist (2018, 2021, the
          May 2023 MoITT draft that reached the Senate); none passed. PECA 2016 is criminal
          law — s.16 punishes misuse of identity information, but it imposes no consent,
          security, retention, breach-notice or access duties on a business. So a Pakistani
          firm holding passports is, as a matter of statute, largely unregulated.

          That is a fact worth stating plainly rather than hiding, because the honest
          conclusion favours the firm: the binding standard here is CANADIAN. PIPEDA
          applies to commercial activity in Ontario (no substantially-similar provincial
          law covers it), and the Mississauga office is commercial activity.

          FOR COUNSEL — the UK GDPR question, researched to primary sources:

          Art. 3(2)(a) catches a non-UK firm whose processing relates to "the offering of
          goods or services... to data subjects in the United Kingdom" (read directly at
          legislation.gov.uk/eur/2016/679/article/3). The test is INTENT TO TARGET, not
          client nationality. On the documented factors — ICO's own internal territorial-
          scope note (FOI IC-327905-Y2Y5, released 5 Sep 2024) and EDPB Guidelines 3/2018 —
          the indicia of targeting are GBP pricing, .co.uk domains, UK-paid search, UK
          marketing, UK phone numbers, UK testimonials. This site has NONE of them, and
          English alone is explicitly weak (it is a business language of Pakistan, so it
          signals nothing about the UK). "Mere accessibility" of a website is expressly
          NOT enough.

          So the marketing indicia point AWAY from scope. What points toward it is that the
          firm knowingly and repeatedly serves real UK-resident clients — and no example in
          either guidance squarely addresses that middle case. GENUINE JUDGMENT CALL.

          CHANGED 14 Dec 2026: the site now loads the Meta pixel for every visitor, with no
          consent prompt. Until then its zero-tracking design closed the Art. 3(2)(b)
          monitoring route; it no longer does, and UK/EU cookie rules (PECR / ePrivacy)
          ask for consent before such a script runs. FOR COUNSEL to weigh.

          If in scope, Art. 27 requires a UK representative in writing. Its exemption is
          CONJUNCTIVE — occasional AND not large-scale Art. 9/Art. 10 data AND unlikely to
          result in a risk. Correction worth having: passports, CNICs, bank statements and
          education records are NOT Art. 9 special-category data (Art. 9(1) covers race,
          politics, religion, trade union, genetic, biometric-ID, health, sex life). So that
          limb does not disqualify us automatically. But "occasional" means outside the
          regular course of business — which ongoing casework plainly is not — so the
          exemption still looks hard to reach. Lawyer's call, not ours.

          Still genuinely open:
            • Confirm the PDP Bill has not passed between Mar and Jul 2026 (secondaries
              only; nobody read the Gazette).
            • Do our files hold Art. 9 data in substance — health, religion, sexual
              orientation surfacing in spousal/asylum matters — or Art. 10 criminal-
              conviction data via character/admissibility disclosures? Not the documents
              themselves, but what is inside them.
            • BE&OE / Protector of Emigrants duties: applies to licensed Overseas
              Employment Promoters (labour recruiters). If we are a pure visa/immigration
              advisory we are likely outside it entirely — but that turns on our actual
              service mix.
        */}
        <h2>The law that applies to your documents</h2>
        <p>
          Here is something most Pakistani firms will not tell you:{' '}
          <strong className="text-ink-900">
            Pakistan has no data protection law in force.
          </strong>{' '}
          A bill has been drafted, redrafted and shelved since 2018. The cybercrime act that does
          exist punishes people who steal your data — it says almost nothing about what a business
          holding your passport must do to look after it.
        </p>
        <p>
          So when a firm in this market tells you your documents are “fully protected under the law”,
          ask them which law. There generally isn’t one.
        </p>
        <p>
          We think the absence of a rule is not a reason to have no standard. Because we operate an
          office in Canada, Canadian federal privacy law reaches part of what we do — and rather than
          run two standards, we would rather hold the whole firm to the higher one.
        </p>
        {/* NOTE FOR THE FIRM (does not render): confirm with counsel whether the
            "higher standard" line above reads as a binding undertaking or a policy,
            and the exact PIPEDA / UK-GDPR scope, before you rely on it. */}

        <h2>If you become a client</h2>
        <p>
          Once you engage us, we hold the documents your case needs — identity documents, financial
          records and the papers for your application — and only the people working on your file can
          see them. We are finalising the full detail of how long we keep them and how to ask for a
          copy or for deletion; in the meantime, ask us and we will tell you plainly.
        </p>

        {/*
          Researched to primary sources 2026-07-17. The AML question is ANSWERED, not open:

          AMLA 2010 s.2(xxxiv) defines "reporting entity" as financial institutions +
          DNFBPs + anyone notified in the Gazette. The DNFBP list at s.2(xii) is closed,
          and the Federal Government's notification implementing the catch-all —
          S.R.O. (I)/2019, Finance Division, dated 23 Dec 2019, read directly at
          https://www.fmu.gov.pk/docs/DNFBP_Notification_Dec_23_2019_2.pdf — designates
          exactly four sectors: accountants, dealers in precious metals/stones, real estate
          agents, and lawyers. Immigration consultants are not there. So AMLA's retention
          duties (s.7(4): 10 years for STR/CTR records; s.7C: 5 years for CDD and
          transaction records) do NOT bind this firm.

          Conclusion: no Pakistani law mandates a retention period for these files.
          Retention is therefore a CHOICE, and the only real constraint is PIPEDA
          Principle 4.5 — keep only as long as necessary for the stated purpose.

          FOR COUNSEL, three live caveats:
            • The Gazette catch-all is open-ended. The Federal Government can notify this
              sector as a DNFBP at any time by a new SRO. This is a snapshot, not a
              guarantee. Re-check https://www.fmu.gov.pk/circulars-notifications/
            • The firm handles client money (fees, government charges). Charging your own
              fee is not the DNFBP "managing client money" limb — but the boundary is a
              lawyer's call, not ours.
            • Emigration Ordinance 1979 ss.17/18/19/22 ARE listed as AMLA Schedule-I
              PREDICATE offences. That is criminal exposure for individuals who commit
              emigration fraud — a different thing entirely from a reporting duty — but it
              is worth the firm understanding the distinction.

          Also verified and discarded: the "Punjab Travel Professionals Regulation Act 2012"
          that surfaces in searches is INDIAN Punjab legislation, not Pakistani. It does not
          apply. Do not let it back in.
        */}
        <h2>How long we keep your documents</h2>
        <p>
          No Pakistani law tells us. There is no statute setting a retention period for immigration
          files, and the anti-money-laundering rules that force banks, jewellers and estate agents to
          keep records for years do not cover firms like ours.
        </p>
        <p>
          Which means how long we hold your passport scan is{' '}
          <strong className="text-ink-900">a decision we make, not one imposed on us</strong> — so it
          is a fair thing to hold us to.
        </p>
        <p>
          We are setting that period now, measured against one principle: we keep your documents only
          for as long as your case and the law actually require, and no longer. Ask us and we will
          tell you where that stands.
        </p>

        <h2>Contact</h2>
        <p>
          Any question about your information — what we hold, or a request to see or remove it —
          message us on WhatsApp and we will point you to the right person.
        </p>
        <p>
          You can also simply come to an office and ask —{' '}
          <Link href="/about" className="link-underline font-semibold text-accent-500">
            we have three
          </Link>
          .
        </p>

        <p className="text-sm text-ink-400">
          {site.name}. This page describes the website at {site.url}.
        </p>
      </Prose>

      <CTASection
        eyebrow="Any question about your data"
        title="Ask us — plainly, and we’ll answer plainly"
        subtitle="Message us on WhatsApp about what we hold, or come to any of our three offices and ask in person."
        waMessage="Hi, I have a question about how you handle my information."
        page="privacy"
      />
    </>
  );
}
