import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ClearDataButton from '@/components/ClearDataButton';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | Dodecordle',
  description:
    'Privacy policy for Dodecordle. What is saved in your browser, what Vercel receives as our host and analytics provider, and how to clear your data.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <PageHeader />

        <h1 className="text-3xl sm:text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-400 mb-8">Last updated: December 22, 2026</p>

        <div className="space-y-6 text-gray-300">
          <section>
            <p>
              Dodecordle is run by Onur Gül. This page explains what information is handled when you play, where it goes, and how to remove it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">The Short Version</h2>
            <p>
              There are no accounts, no ads, and we set no cookies. Your game is saved only in your own browser. Vercel hosts the site and counts visits for us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Game Data Saved in Your Browser</h2>
            <p className="mb-4">
              When you start the daily game, your guesses, results and the puzzle date are saved in your browser's local storage so you can leave and come back. This data is not sent to us. A saved game is removed the next time you open the site after a new daily puzzle has started. Practice games are not saved.
            </p>
            <p className="mb-4">
              You can remove everything Dodecordle has saved in this browser, including statistics left by early versions of the site:
            </p>
            <ClearDataButton />
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Hosting</h2>
            <p>
              The site is hosted by Vercel. Like any web host, Vercel receives your IP address, browser type and the address of the page you ask for, and may keep them in request logs to run and protect the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Visit Statistics</h2>
            <p className="mb-4">
              We use Vercel Web Analytics to see how many people visit and which pages they open. For each page view, Vercel may record the time, the page address, the page that linked you here, your approximate location (country, region and city), and your device type, operating system and browser.
            </p>
            <p>
              It does not use cookies. Vercel tells visits apart with a code made from the request, and says it discards that code after 24 hours. You can read more in <a href="https://vercel.com/docs/analytics/privacy-policy" className="text-blue-400 hover:text-blue-300 underline">Vercel's description of Web Analytics</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Ads</h2>
            <p>
              Dodecordle shows no ads. Earlier versions of the site loaded Google AdSense, which may have saved Google cookies in your browser. We cannot remove those from here, but you can delete them in your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Changes</h2>
            <p>
              If this policy changes, the new version will be posted on this page with a new date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">Contact</h2>
            <p>
              For any question about your privacy or this page, write to <a href="mailto:onur@onurgul.ca" className="text-blue-400 hover:text-blue-300 underline">onur@onurgul.ca</a>.
            </p>
          </section>
        </div>

        <PageFooter showGameCTAs={false} />
      </div>
    </div>
  );
}
