import Link from 'next/link';
import { CompareTable } from '@/components/CompareTable';
import { FEE, OFFICIAL, TIME, TIMES_UPDATED, cad } from '@/lib/official-fees';

/**
 * Published 16 December 2026, approved by the owner the same day. C10 and C11
 * rules are from IRCC's instructions to its own officers: C10 (page details
 * 2026-10-20) and C11 (page details 2025-05-27), read in a browser on
 * 16 December 2026. Fees and the work permit time come from lib/official-fees.ts,
 * which records their sources and needs a monthly check.
 *
 * Our own reading, not IRCC's: the table's "often mistaken for" logic, the
 * advice on which code fits, and the warning about sellers. IRCC publishes one
 * time for all work permits from Pakistan, not one per code.
 */
const a = 'font-semibold';

const C10 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/canadian-interests-significant-benefit-general-guidelines-r205-c10.html';
const C11 =
  'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/exemption-codes/entrepreneurs-self-employed-seeking-only-temp-residence-r205-c11.html';

const ROWS: [string, string, string][] = [
  ['Who it is for', 'A worker whose job would clearly benefit Canada', 'An owner who will run their own business in Canada'],
  ['Who makes the job offer', 'A Canadian employer, through IRCC’s Employer Portal', 'You do, for yourself, through the same portal'],
  ['Ownership', 'Not part of the test', 'You must control at least 51% of the business'],
  ['Your own money', 'No investment amount is set', 'Business funds, plus separate funds to support yourself; no fixed investment amount'],
  ['What you must prove', 'A significant economic, social or cultural benefit', 'The same benefit, plus a real start-up plan and a temporary stay'],
  ['Length', 'No standard length given in the instructions', 'Normally up to 18 months'],
];

/** Left: from IRCC's C10 instructions. Right: our suggestions, except the awards and publications, which IRCC names. */
const EVIDENCE: [string, string][] = [
  ['Does the job match the benefit?', 'A detailed job offer: the duties, and how each one leads to the benefit'],
  ['Can this person do it?', 'Degrees, licences, reference letters and proof of past results'],
  ['Does the good reach beyond the employer?', 'Jobs or training planned for Canadians, contracts, letters from customers or the community'],
  ['Is the achievement real?', 'Awards, patents, publications, or membership of a body that requires excellence'],
  ['Is the employer active in the field?', 'Company records, and its plans to grow or improve in its industry'],
];

export default function C10VisaCanada() {
  return (
    <>
      <p>
        <strong>A “C10 visa” is a Canadian work permit for a job that brings a significant benefit to Canada.</strong>{' '}
        It needs no labour market test (LMIA), but it does need a job offer from an employer. If you want to run
        your own business in Canada, the code to look at is C11, not C10.
      </p>

      <h2>What is the C10 visa in Canada?</h2>
      <p>
        C10 is a code inside IRCC’s system, not a separate visa. It sits under section 205(a) of the immigration
        regulations. IRCC’s{' '}
        <a href={C10} rel="noopener noreferrer" target="_blank" className={a}>
          instructions to its officers
        </a>{' '}
        describe it as flexibility for “unique or exceptional situations”.
      </p>
      <p>
        The same page says C10 should not be used “for the sake of convenience”. The benefit has to be clear,
        compelling and documented. So it is not a general route for anyone without an LMIA.
      </p>

      <h2>What is the difference between C10 and C11?</h2>
      <p>Both codes rest on a significant benefit to Canada. The difference is who you are: an employee or an owner.</p>
      <CompareTable
        caption="C10 and C11 work permits compared"
        columns={['Question', 'C10', 'C11']}
        rows={ROWS.map(([q, c10, c11]) => ({ label: q, cells: [c10, c11] }))}
      />
      <p>
        IRCC’s{' '}
        <a href={C11} rel="noopener noreferrer" target="_blank" className={a}>
          C11 instructions
        </a>{' '}
        deal with the case in between. Someone who owns less than 51% and comes to work in the business must apply
        as an employee. That may mean an LMIA, or another LMIA-exempt code.
      </p>
      <p>
        Our{' '}
        <Link href="/work-permit-canada" className={a}>
          C11 work permit guide
        </Link>{' '}
        covers the ownership test, the funds and the evidence in full.
      </p>

      <h2>What are the C10 visa requirements?</h2>
      <p>IRCC’s instructions ask for two things:</p>
      <ul>
        <li>
          <strong>An offer of employment number.</strong> The employer gets it by submitting the job offer in
          IRCC’s Employer Portal. A paper form is accepted only when IRCC has authorised it.
        </li>
        <li>
          <strong>Detailed evidence of the benefit.</strong> An employment letter can explain how your work would
          help Canada, but the claim needs documents behind it.
        </li>
      </ul>
      <p>
        Copying wording from IRCC’s website is “not sufficient evidence”, the instructions say. The officer also
        checks that your duties, qualifications and experience match both the job and the benefit.
      </p>
      <p>
        There is no published success rate for C10, and no minimum investment. Be careful with anyone who quotes you either.
      </p>

      <h2>What evidence should a C10 application include?</h2>
      <p>
        IRCC sets no fixed list. Its instructions tell officers what to look at, so the file should answer each point.
      </p>
      <CompareTable
        caption="What an officer checks in a C10 application and what can support it"
        columns={['What the officer checks', 'What can support it']}
        rows={EVIDENCE.map(([q, e]) => ({ label: q, cells: [e] }))}
      />

      <h2>What counts as a significant benefit?</h2>
      <p>
        The good your work does must reach beyond you, your family and your employer. IRCC’s examples include:
      </p>
      <ul>
        <li>creating many jobs or training places for Canadians;</li>
        <li>bringing a new or unique product or service that Canadians would otherwise lack;</li>
        <li>growing a Canadian industry or its exports;</li>
        <li>bringing investment and activity to a remote area;</li>
        <li>recognised achievement in the arts, science or scholarship.</li>
      </ul>
      <p>
        It need not be felt across the whole country. Officers are told to judge “significant” against the town,
        the industry or the sector. A benefit in one small community can count if it is well documented.
      </p>

      <h2>How much does a C10 work permit cost, and how long does it take?</h2>
      <p>
        You pay {cad(FEE.workPermit)} for the work permit and {cad(FEE.biometrics)} for biometrics, if you must
        give them. The employer pays a {cad(FEE.employerCompliance)} compliance fee, unless exempt. Those are from
        IRCC’s{' '}
        <a href={OFFICIAL.fees} rel="noopener noreferrer" target="_blank" className={a}>
          fee list
        </a>{' '}
        of 16 December 2026.
      </p>
      <p>
        IRCC does not publish a time for C10 alone. For all work permit applications from Pakistan, its{' '}
        <a href={OFFICIAL.times} rel="noopener noreferrer" target="_blank" className={a}>
          processing times tool
        </a>{' '}
        showed {TIME.work}, updated {TIMES_UPDATED}. Our guide to{' '}
        <Link href="/canada-immigration-from-pakistan/visa-fees" className={a}>
          Canada visa fees and times from Pakistan
        </Link>{' '}
        has the rupee amounts and the other visas.
      </p>

      <h2>How do you apply for a C10 work permit from Pakistan?</h2>
      <ol>
        <li>The Canadian employer submits the job offer in IRCC’s Employer Portal and explains the benefit there.</li>
        <li>The employer pays the compliance fee, unless exempt, and gives you the offer of employment number.</li>
        <li>You apply online for a work permit, with that number and the evidence of the benefit.</li>
        <li>
          You give{' '}
          <Link href="/canada-immigration-from-pakistan/biometrics" className={a}>
            biometrics in Pakistan
          </Link>
          , if IRCC asks for them, and wait for the decision.
        </li>
      </ol>
      <p>For a job in Quebec, C10 does not need a Quebec Acceptance Certificate (CAQ).</p>

      <h2>Why is a C10 work permit refused?</h2>
      <p>Going by the instructions, a C10 file is weak when:</p>
      <ul>
        <li>the benefit helps only you, your family and the employer;</li>
        <li>the explanation is copied from IRCC’s website;</li>
        <li>your duties or experience do not match the benefit claimed;</li>
        <li>the officer thinks the risk, such as displacing Canadians or holding down wages, is greater than the benefit;</li>
        <li>C10 looks like a convenient way around the LMIA.</li>
      </ul>
      <p>
        A refusal does not end your options. Our guide to{' '}
        <Link href="/work-permit-canada/refusals" className={a}>
          C11 and C10 refusals
        </Link>{' '}
        shows what to do next, and how long you have to go to court.
      </p>

      <h2>Can a Pakistani business owner use C10?</h2>
      <p>
        Usually not to run their own company. If you will own and manage the business, IRCC has a code for exactly
        that, C11. Choosing C10 because it sounds easier would not change what the officer has to be satisfied of.
      </p>
      <p>
        Neither code is permanent residence. IRCC’s C11 page says owners who intend to settle should be assessed
        under other codes, linked to provincial or federal business programs. Our page on{' '}
        <Link href="/business-immigration" className={a}>
          business immigration
        </Link>{' '}
        explains those.
      </p>
      <p>
        Be careful with anyone selling a “C10 job offer”. The employer and the benefit must both be real, and a
        false offer can count as{' '}
        <Link href="/refusals/misrepresentation" className={a}>
          misrepresentation
        </Link>
        . Our post on{' '}
        <Link href="/blog/lmia-exempt-work-permit-codes" className={a}>
          LMIA-exempt codes
        </Link>{' '}
        lists what the other codes mean.
      </p>
    </>
  );
}
