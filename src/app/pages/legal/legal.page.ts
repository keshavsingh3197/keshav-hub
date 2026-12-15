import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS } from '../../data/apps.catalog';
import { HUB_TOOLS } from '../../data/creators-plans.catalog';
import { ConsentChoice, ConsentService } from '../../services/consent.service';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent, IconName } from '../../ui/icon.component';

interface GlanceItem {
  icon: IconName;
  /** Translation key prefix: `<key>.title` and `<key>.text`. */
  key: string;
}

const PRIVACY_GLANCE: GlanceItem[] = [
  { icon: 'shield', key: 'legal.glance.sold' },
  { icon: 'cookie', key: 'legal.glance.optIn' },
  { icon: 'lock', key: 'legal.glance.encrypted' },
  { icon: 'file', key: 'legal.glance.delete' },
];

const SECURITY_GLANCE: GlanceItem[] = [
  { icon: 'lock', key: 'legal.glance.tls' },
  { icon: 'user', key: 'legal.glance.passkeys' },
  { icon: 'shield', key: 'legal.glance.httpOnly' },
  { icon: 'server', key: 'legal.glance.least' },
];

@Component({
  selector: 'app-glance',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="glance">
      @for (g of items(); track g.key) {
        <div class="glance-item">
          <span class="icon-chip sm glance-chip"><app-icon [name]="g.icon" [size]="18" /></span>
          <div><strong>{{ i18n.t(g.key + '.title') }}</strong><span>{{ i18n.t(g.key + '.text') }}</span></div>
        </div>
      }
    </div>
  `,
  styles: `.glance-chip { background: linear-gradient(135deg, #059669, #0d9488); }`,
})
export class GlanceComponent {
  readonly i18n = inject(I18nHubService);
  readonly items = input<GlanceItem[]>([]);
}

@Component({
  selector: 'app-privacy-page',
  standalone: true,
  imports: [RouterLink, GlanceComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('footer.privacy') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.eyebrow') }}</span>
        <h1>{{ i18n.t('pages.privacyTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.privacyLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <app-glance [items]="glance" />
@if (i18n.isHindi()) {
        <p class="callout">{{ i18n.t('legal.hiNote') }}</p>
        <h2>0. आपकी पसंद, एक नज़र में</h2>
        <p>
          विज़िट की गिनती तभी भेजी जाती है जब आप कुकी बैनर में <strong>सभी स्वीकारें</strong> चुनते हैं। <strong>केवल ज़रूरी</strong> चुनने पर विज़िट गिनती बंद हो जाती है और Google AdSense से गैर-व्यक्तिगत विज्ञापन माँगे जाते हैं। आप इसे कभी भी फ़ुटर में <em>कुकी सेटिंग</em> से या <a routerLink="/cookie-policy">कुकी नीति</a> पेज पर बदल सकते हैं।
        </p>
        <h2>1. परिचय और दायरा</h2>
        <p>
          आपकी गोपनीयता मायने रखती है। यह वेबसाइट (<code>https://keshavsingh.in</code>) केवल उतना ही डेटा लेती है जितना इंटरैक्टिव कैलकुलेटर चलाने, माँगे गए पेज भरोसेमंद ढंग से दिखाने, पेज ट्रैफ़िक की कुल गिनती करने, और संपर्क पेज से अपनी इच्छा से भेजे गए संदेशों का जवाब देने के लिए ज़रूरी है।
        </p>

        <h2>2. कौन-सी जानकारी ली जाती है</h2>
        <ul>
          <li><strong>उपयोग और विज़िट डेटा:</strong> पेज व्यू के कुल रास्ते, ब्राउज़र की भाषा और रेफ़रर हेडर, जिनका उपयोग केवल सेवाओं को ठीक से चलाए रखने के लिए होता है।</li>
          <li><strong>अपनी इच्छा से भेजे गए संपर्क संदेश:</strong> संपर्क फ़ॉर्म भेजने पर नाम, ईमेल पता, चुना गया विषय और संदेश, जो एडमिन स्टोरेज में एन्क्रिप्ट करके रखे जाते हैं।</li>
          <li><strong>सेंट्रल SSO खाते (वैकल्पिक):</strong> केवल वे विज़िटर जो <code>admin.keshavsingh.in</code> से साइन-इन वाले क्रिएटर वर्कस्पेस चुनते हैं, उनके पास <code>.keshavsingh.in</code> तक सीमित सेशन टोकन होते हैं।</li>
        </ul>

        <h2>3. Google AdSense और तृतीय-पक्ष विज्ञापन कुकीज़</h2>
        <p>
          Google, एक तृतीय-पक्ष विक्रेता के रूप में, <code>keshavsingh.in</code> पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करता है। विज्ञापन कुकीज़ की मदद से Google और उसके साझेदार इस साइट और/या इंटरनेट की दूसरी वेबसाइटों पर आपकी विज़िट के आधार पर विज्ञापन दिखा सकते हैं।
        </p>
        <ul>
          <li>विज़िटर <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google विज्ञापन सेटिंग</a> पर जाकर व्यक्तिगत विज्ञापन बंद कर सकते हैं।</li>
          <li>या फिर विज़िटर <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> पर जाकर तृतीय-पक्ष विक्रेताओं की व्यक्तिगत विज्ञापन कुकीज़ बंद कर सकते हैं, या हमारे <a routerLink="/cookie-policy">कुकी नीति</a> पेज पर अपनी प्राथमिकता बदल सकते हैं।</li>
        </ul>

        <h2>4. मोबाइल ऐप (FamSphere — in.keshavsingh.famsphere)</h2>
        <p>अगर आप हमारे मोबाइल ऐप, जैसे <strong>FamSphere</strong>, का उपयोग करते हैं, तो हम आपकी स्पष्ट फ़ोन अनुमति मिलने पर ही नीचे दिए डेटा तक पहुँच माँग सकते हैं:</p>
        <ul>
          <li><strong>स्वास्थ्य और फ़िटनेस डेटा:</strong> क़दम गिनने जैसे गतिविधि सेंसर, जिनसे फ़िटनेस, दूरी और कैलोरी का अनुमान लगता है; यह डेटा फ़ोन पर रहता है या आपके परिवार के दायरे में सुरक्षित रूप से सिंक होता है।</li>
          <li><strong>फ़ाइलें और मीडिया:</strong> तस्वीर से PDF बनाने या प्रोफ़ाइल फ़ोटो जैसी सुविधाओं के लिए चुनी गई तस्वीरें या दस्तावेज़।</li>
          <li><strong>संपर्क और लोकेशन:</strong> वैकल्पिक पारिवारिक संपर्क सूची और परिवार के निजी दायरे में अपनी जगह साझा करना, केवल तब जब आप ख़ुद इसे चालू करें।</li>
        </ul>

        <h2>5. डेटा कितने समय तक रहता है, हटाना और संपर्क</h2>
        <p>
          आप हमारे फ़ॉर्म से भेजे किसी भी संदेश को हटाने का अनुरोध कर सकते हैं या कभी भी अपनी सहमति सेटिंग देख सकते हैं; इसके लिए
          <a href="mailto:keshavsingh4522@gmail.com">keshavsingh4522&#64;gmail.com</a> पर लिखें या <a routerLink="/contact">संपर्क पेज</a> पर जाएँ।
        </p>
        } @else {
        <h2>0. Your Choices at a Glance</h2>
        <p>
          Visit telemetry is sent only after you choose <strong>Accept all</strong> in the cookie banner. Choosing <strong>Essential only</strong> stops visit counting and asks Google AdSense for non-personalised ads. You can change this anytime from <em>Cookie settings</em> in the footer or on the <a routerLink="/cookie-policy">Cookie Policy</a> page.
        </p>
        <h2>1. Overview &amp; Scope</h2>
        <p>
          Your privacy matters. This website (<code>https://keshavsingh.in</code>) collects only the minimum data necessary to operate interactive calculators, deliver requested pages reliably, measure aggregated page traffic, and answer messages submitted voluntarily via the Contact page.
        </p>

        <h2>2. Information Collected</h2>
        <ul>
          <li><strong>Usage &amp; Telemetry Data:</strong> Non-invasive aggregated page view paths, browser locale, and referrer headers used strictly to keep ecosystem services healthy.</li>
          <li><strong>Voluntary Contact Submissions:</strong> Name, email address, topic selection, and message text when you submit the Contact form, encrypted at rest inside Admin storage.</li>
          <li><strong>Central SSO Accounts (Optional):</strong> Only visitors who opt into authenticated creator workspaces via <code>admin.keshavsingh.in</code> hold session tokens scoped to <code>.keshavsingh.in</code>.</li>
        </ul>

        <h2>3. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>
          Google, as a third-party vendor, uses cookies to serve ads on <code>keshavsingh.in</code>. Google’s use of advertising cookies enables it and its partners to serve ads to visitors based on their visits to this site and/or other websites across the Internet.
        </p>
        <ul>
          <li>Visitors may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
          <li>Alternatively, visitors can opt out of third-party vendor personalized advertising cookies by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> or managing local preferences on our <a routerLink="/cookie-policy">Cookie Policy</a> page.</li>
        </ul>

        <h2>4. Mobile Applications (FamSphere — in.keshavsingh.famsphere)</h2>
        <p>If you use our mobile applications, such as <strong>FamSphere</strong>, we may request access to the following data only with your explicit OS permission:</p>
        <ul>
          <li><strong>Health &amp; Fitness Data:</strong> Physical activity sensors (such as pedometer / step counter) for local fitness tracking, distance calculation, and calorie estimates kept on-device or synced securely to your family circle.</li>
          <li><strong>Files &amp; Media:</strong> Selected images or documents for utilities such as Image-to-PDF conversion or profile photos.</li>
          <li><strong>Contacts &amp; Location:</strong> Optional family directory convenience and private family circle whereabouts sharing when explicitly toggled on by the user.</li>
        </ul>

        <h2>5. Data Retention, Deletion &amp; Contact</h2>
        <p>
          You may request deletion of any message submitted via our forms or review your consent settings at any time by writing to
          <a href="mailto:keshavsingh4522@gmail.com">keshavsingh4522&#64;gmail.com</a> or visiting the <a routerLink="/contact">Contact page</a>.
        </p>
        }
      </div>
    </section>
  `,
})
export class PrivacyPolicyPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly glance = PRIVACY_GLANCE;
}

@Component({
  selector: 'app-security-page',
  standalone: true,
  imports: [RouterLink, GlanceComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.security') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.trustEyebrow') }}</span>
        <h1>{{ i18n.t('pages.securityTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.securityLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <app-glance [items]="glance" />

@if (i18n.isHindi()) {
        <h2>हम आपकी सुरक्षा कैसे करते हैं</h2>
        <ul>
          <li><strong>एक ही पहचान सर्वर।</strong> हर ऐप के लिए साइन-इन केवल <code>id.keshavsingh.in</code> पर OAuth2 JWT और FIDO2 पासकी से होता है। ऐप्स आपका पासवर्ड कभी नहीं देखते।</li>
          <li><strong>कम समय वाले टोकन।</strong> एक्सेस टोकन केवल मेमोरी में रहते हैं; बदलता रहने वाला रिफ़्रेश टोकन एक <code>HttpOnly</code>, <code>Secure</code> कुकी है, जिसे पेज की स्क्रिप्ट नहीं पढ़ सकतीं।</li>
          <li><strong>एन्क्रिप्शन।</strong> सारा ट्रैफ़िक HTTPS (TLS 1.2+) पर चलता है। संपर्क संदेश और खाते के रिकॉर्ड एन्क्रिप्ट करके रखे जाते हैं।</li>
          <li><strong>कम से कम डेटा।</strong> इस साइट के लिए किसी खाते की ज़रूरत नहीं है। कैलकुलेटर पूरी तरह आपके ब्राउज़र में चलते हैं।</li>
        </ul>

        <h2>सुरक्षा कमज़ोरी की रिपोर्ट करें</h2>
        <p>
          किसी <code>*.keshavsingh.in</code> साइट या ऐप में कोई सुरक्षा समस्या मिली? कृपया
          <a href="mailto:keshavsingh4522@gmail.com?subject=Security%20report">keshavsingh4522&#64;gmail.com</a>
          पर <em>“Security report”</em> विषय के साथ ईमेल करें, जिसमें समस्या दोहराने के चरण और प्रभावित URL हों। मशीन से पढ़ने योग्य जानकारी
          <a href="/.well-known/security.txt">/.well-known/security.txt</a> में है।
        </p>
        <h3>हमारा वादा</h3>
        <ul>
          <li>हम रिपोर्ट मिलने की पुष्टि करते हैं और समस्या ठीक होने तक आपको जानकारी देते रहते हैं।</li>
          <li>इस नीति का पालन करने वाले नेकनीयत शोध के ख़िलाफ़ हम कोई कार्रवाई नहीं करेंगे।</li>
          <li>आपकी अनुमति से, सुधार जारी होने के बाद हम आपको श्रेय देते हैं।</li>
        </ul>
        <h3>कृपया ऐसा न करें</h3>
        <ul>
          <li>दूसरों का डेटा देखना, बदलना या हटाना — अपने ख़ुद के परीक्षण खाते इस्तेमाल करें।</li>
          <li>डिनायल-ऑफ़-सर्विस, स्पैम या सोशल-इंजीनियरिंग परीक्षण।</li>
          <li>समस्या ठीक होने से पहले उसे सार्वजनिक करना।</li>
        </ul>

        <div class="callout">
          गोपनीयता से जुड़ा अनुरोध है? <a routerLink="/privacy-policy">गोपनीयता नीति</a> देखें या <a routerLink="/data-deletion">अपना डेटा हटाएँ</a>।
        </div>
        } @else {
        <h2>How We Protect You</h2>
        <ul>
          <li><strong>One identity server.</strong> Sign-in for every app happens only at <code>id.keshavsingh.in</code> using OAuth2 JWTs and FIDO2 passkeys. Apps never see your password.</li>
          <li><strong>Short-lived tokens.</strong> Access tokens live in memory only; the rotating refresh token is an <code>HttpOnly</code>, <code>Secure</code> cookie that page scripts cannot read.</li>
          <li><strong>Encryption.</strong> All traffic uses HTTPS (TLS 1.2+). Contact messages and account records are encrypted at rest.</li>
          <li><strong>Least data.</strong> This hub needs no account. Calculators run entirely in your browser.</li>
        </ul>

        <h2>Report a Vulnerability</h2>
        <p>
          Found a security issue in any <code>*.keshavsingh.in</code> site or app? Please email
          <a href="mailto:keshavsingh4522@gmail.com?subject=Security%20report">keshavsingh4522&#64;gmail.com</a>
          with the subject <em>“Security report”</em>, steps to reproduce, and the affected URL. Machine-readable details are in
          <a href="/.well-known/security.txt">/.well-known/security.txt</a>.
        </p>
        <h3>Our Promise</h3>
        <ul>
          <li>We acknowledge reports and keep you updated until the issue is fixed.</li>
          <li>We will not pursue action against good-faith research that follows this policy.</li>
          <li>With your permission, we credit you once the fix ships.</li>
        </ul>
        <h3>Please Don’t</h3>
        <ul>
          <li>Access, change or delete other people’s data — use your own test accounts.</li>
          <li>Run denial-of-service, spam or social-engineering tests.</li>
          <li>Disclose the issue publicly before it is fixed.</li>
        </ul>

        <div class="callout">
          Privacy request instead? See the <a routerLink="/privacy-policy">Privacy Policy</a> or <a routerLink="/data-deletion">delete your data</a>.
        </div>
        }
      </div>
    </section>
  `,
})
export class SecurityPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly glance = SECURITY_GLANCE;
}

@Component({
  selector: 'app-terms-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('pages.termsTitle') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.eyebrow') }}</span>
        <h1>{{ i18n.t('pages.termsTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.termsLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <p class="callout">{{ i18n.t('legal.hiNote') }}</p>
        <h2>1. स्वीकार्य उपयोग</h2>
        <p>keshavsingh.in के इंटरैक्टिव कैलकुलेटर, ऐप पेज और क्रिएटर सामग्री जानकारी, शिक्षा और कामकाज में सुविधा के लिए हैं। स्वचालित स्क्रैपिंग, ट्रैफ़िक का दुरुपयोग, या साइन-इन वाले SSO एंडपॉइंट को टटोलना मना है।</p>
        <h2>2. बौद्धिक संपदा</h2>
        <p>मौलिक लिखित सामग्री, पेज का डिज़ाइन, 3D एनिमेशन सीरीज़ और प्लेटफ़ॉर्म की ब्रांडिंग केशव सिंह की है, जब तक कि वह GitHub पर MIT जैसे किसी ओपन-सोर्स लाइसेंस के तहत साफ़ तौर पर न दी गई हो।</p>
        <h2>3. दूसरे सबडोमेन और तृतीय-पक्ष लिंक</h2>
        <p>साथी प्लेटफ़ॉर्म (जैसे studio, panchang, pratiyogita, portfolio) के लिंक साझा सुरक्षा नियमों के अधीन रहते हैं; बाहरी तृतीय-पक्ष प्लेटफ़ॉर्म (जैसे YouTube या GitHub) अपनी-अपनी सेवा शर्तों का पालन करते हैं।</p>
        <h2>4. कोई गारंटी नहीं</h2>
        <p>सभी कैलकुलेटर और ऐप की जानकारी "जैसी है वैसी" दी जाती है, किसी ख़ास कमाई, परीक्षा परिणाम या लगातार उपलब्धता की कोई गारंटी के बिना।</p>
        <p>अनुमति या लाइसेंस से जुड़े सवालों के लिए <a routerLink="/contact">हमसे संपर्क करें</a>।</p>
        } @else {
        <h2>1. Acceptable Use</h2>
        <p>Interactive calculators, app pages, and creator showcases on keshavsingh.in are provided for informational, educational, and productivity use. Automated scraping, abusive traffic bursts, or probing authenticated SSO endpoints is prohibited.</p>
        <h2>2. Intellectual Property</h2>
        <p>Original written content, page layouts, custom 3D animation series, and platform source branding belong to Keshav Singh unless explicitly licensed under an open-source repository license such as MIT on GitHub.</p>
        <h2>3. External Subdomains &amp; Third-Party Links</h2>
        <p>Links pointing to sibling platforms (e.g. studio, panchang, pratiyogita, portfolio) remain governed by shared ecosystem security rules; external third-party platforms (such as YouTube or GitHub) follow their respective terms of service.</p>
        <h2>4. No Warranty</h2>
        <p>All calculators and app information are supplied "as is" without express or implied guarantees of specific revenue, exam outcomes, or uptime.</p>
        <p><a routerLink="/contact">Contact us</a> with questions regarding permissions or licensing.</p>
        }
      </div>
    </section>
  `,
})
export class TermsPageComponent {
  readonly i18n = inject(I18nHubService);
}

@Component({
  selector: 'app-cookie-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('footer.cookies') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.eyebrow') }}</span>
        <h1>{{ i18n.t('pages.cookiesTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.cookiesLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>किस तरह की कुकीज़/स्टोरेज</h2>
        <ul>
          <li><strong>ज़रूरी प्राथमिकताएँ:</strong> लाइट/डार्क थीम (<code>ks_hub_theme</code>), आपकी कुकी सहमति (<code>ks_hub_consent</code>) और भाषा की पसंद (<code>ks_lang</code>, <code>ks_hub_lang</code>) ब्राउज़र में सहेजी जाती है।</li>
          <li><strong>विज़िट गिनती (आपकी सहमति पर):</strong> हल्के विज़िट काउंटर (पेज का रास्ता और रेफ़रर, कोई पहचान नहीं), जो केवल <em>सभी स्वीकारें</em> चुनने के बाद भेजे जाते हैं।</li>
          <li><strong>विज्ञापन (Google AdSense):</strong> सहमति लागू होने पर संदर्भ आधारित या व्यक्तिगत विज्ञापन सुरक्षित रूप से दिखाने के लिए Google द्वारा उपयोग की जाने वाली कुकीज़।</li>
        </ul>

        <div class="card">
          <h3>अपनी प्राथमिकता बदलें</h3>
          <p>अभी सहेजी गई सहमति: <strong>{{ currentConsent() }}</strong></p>
          <div class="pill-bar">
            <button type="button" class="btn btn-primary btn-sm" (click)="setConsent('accepted')">{{ i18n.t('consent.accept') }}</button>
            <button type="button" class="btn btn-outline btn-sm" (click)="setConsent('essential')">{{ i18n.t('consent.essential') }}</button>
          </div>
        </div>
        } @else {
        <h2>Categories Used</h2>
        <ul>
          <li><strong>Essential Preferences:</strong> Stores light/dark theme choice (<code>ks_hub_theme</code>), your cookie consent choice (<code>ks_hub_consent</code>) and your language choice (<code>ks_lang</code>, <code>ks_hub_lang</code>) in your browser.</li>
          <li><strong>Analytics Telemetry (opt-in):</strong> Lightweight visit counters (page path and referrer, no identifiers) sent only after you choose <em>Accept all</em>.</li>
          <li><strong>Advertising (Google AdSense):</strong> Cookies used by Google to serve contextual or personalized ads safely when consent applies.</li>
        </ul>

        <div class="card">
          <h3>Manage Local Preference</h3>
          <p>Current stored consent status: <strong>{{ currentConsent() }}</strong></p>
          <div class="pill-bar">
            <button type="button" class="btn btn-primary btn-sm" (click)="setConsent('accepted')">Accept All</button>
            <button type="button" class="btn btn-outline btn-sm" (click)="setConsent('essential')">Essential Only</button>
          </div>
        </div>
        }
      </div>
    </section>
  `,
})
export class CookiePolicyPageComponent {
  readonly i18n = inject(I18nHubService);
  private readonly consent = inject(ConsentService);
  readonly currentConsent = computed(() => {
    const c = this.consent.choice();
    return this.i18n.t(c === 'accepted' ? 'legal.consentAccepted' : c === 'essential' ? 'legal.consentEssential' : 'legal.consentUnset');
  });

  setConsent(val: ConsentChoice): void {
    this.consent.choose(val);
  }
}

@Component({
  selector: 'app-disclaimer-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('footer.disclaimer') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.eyebrow') }}</span>
        <h1>{{ i18n.t('legal.disclaimerTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.disclaimerLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>क्रिएटर कमाई के अनुमान</h2>
        <p>YouTube कमाई अनुमानक और शॉर्ट्स पेसिंग प्लानर के नतीजे केवल योजना बनाने के लिए गणितीय अनुमान हैं। असली विज्ञापन भुगतान दर्शकों के क्षेत्र, मौसमी विज्ञापन बजट और प्लेटफ़ॉर्म की नीतियों के अनुसार बदलते रहते हैं।</p>
        <h2>वैदिक कैलेंडर और खगोलीय सूचना</h2>
        <p>वैदिक मुहूर्त और काल का समय सटीक भौगोलिक स्थिति और अवलोकन की परंपराओं पर बहुत निर्भर करता है। धार्मिक अनुष्ठानों के लिए <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">panchang.keshavsingh.in</a> पर स्थानीय गणना देखें और अपने क्षेत्र के पंडित जी से सलाह लें।</p>
        <h2>बाहरी लिंक की नीति</h2>
        <p>keshavsingh.in और हमारे YouTube विवरणों में साझा हर बाहरी लिंक जाँचा जाता है, ताकि उसमें कोई मैलवेयर, धोखे वाला रीडायरेक्ट या बिना अनुमति कॉपीराइट सामग्री न हो।</p>
        } @else {
        <h2>Creator Revenue Estimates</h2>
        <p>Outputs from the YouTube Earnings Estimator and Shorts Pacing Planner are mathematical simulations for planning only. Real-world ad payouts fluctuate based on audience geography, seasonal advertiser budgets, and platform policies.</p>
        <h2>Vedic Calendar &amp; Astronomical Notice</h2>
        <p>Vedic Muhurat and Kaal windows depend closely on exact geographic coordinates and observational traditions. Consult local planetary longitude views on <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">panchang.keshavsingh.in</a> and regional priests for religious ceremonies.</p>
        <h2>External Links Policy Compliance</h2>
        <p>Every outbound link shared inside keshavsingh.in and our companion YouTube descriptions is reviewed to ensure no malware, deceptive redirects, or unauthorized copyright distribution exist.</p>
        }
      </div>
    </section>
  `,
})
export class DisclaimerPageComponent {
  readonly i18n = inject(I18nHubService);
}

@Component({
  selector: 'app-sitemap-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('footer.sitemap') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.dirEyebrow') }}</span>
        <h1>{{ i18n.t('pages.sitemapTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.sitemapLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <div class="card">
          <h2>{{ i18n.t('legal.smPrimary') }}</h2>
          <ul>
            <li><a routerLink="/">{{ i18n.t('legal.smHome') }}</a></li>
            <li><a routerLink="/apps">{{ i18n.t('legal.smApps') }}</a></li>
            <li><a routerLink="/tools">{{ i18n.t('legal.smTools') }}</a></li>
            <li><a routerLink="/creators">{{ i18n.t('legal.smCreators') }}</a></li>
            <li><a routerLink="/plans">{{ i18n.t('legal.smPlans') }}</a></li>
            <li><a routerLink="/roadmap">{{ i18n.t('legal.smRoadmap') }}</a></li>
            <li><a routerLink="/interact">{{ i18n.t('sections.howToInteract') }}</a></li>
            <li><a routerLink="/about">{{ i18n.t('legal.smAbout') }}</a></li>
            <li><a routerLink="/contact">{{ i18n.t('statusPage.support') }}</a></li>
          </ul>

          <h2>{{ i18n.t('legal.eyebrow') }}</h2>
          <ul>
            <li><a routerLink="/privacy-policy">{{ i18n.t('legal.smPrivacy') }}</a></li>
            <li><a routerLink="/terms">{{ i18n.t('pages.termsTitle') }}</a></li>
            <li><a routerLink="/cookie-policy">{{ i18n.t('footer.cookies') }}</a></li>
            <li><a routerLink="/disclaimer">{{ i18n.t('footer.disclaimer') }}</a></li>
            <li><a routerLink="/security">{{ i18n.t('legal.smSecurity') }}</a></li>
            <li><a routerLink="/data-deletion">{{ i18n.t('legal.smDeletion') }}</a></li>
          </ul>
        </div>

        <div class="card">
          <h2>{{ i18n.t('legal.smCalcs') }}</h2>
          <ul>
            @for (t of tools; track t.slug) {
              <li><a [routerLink]="['/tools', t.slug]">{{ i18n.t('items.tools.' + t.slug + '.title', t.title) }}</a></li>
            }
          </ul>

          <h2>{{ i18n.t('nav.apps') }}</h2>
          <ul>
            @for (a of apps; track a.slug) {
              <li><a [routerLink]="['/apps', a.slug]">{{ i18n.t('items.apps.' + a.slug + '.name', a.name) }}</a></li>
            }
          </ul>

          <h2>{{ i18n.t('legal.smLegacy') }}</h2>
          <ul>
            <li><a routerLink="/privacy">/privacy</a> ({{ i18n.t('legal.smL1') }})</li>
            <li><a routerLink="/resume">/resume</a> ({{ i18n.t('legal.smL2') }})</li>
            <li><a routerLink="/data-deletion">/data-deletion</a> ({{ i18n.t('legal.deletionTitle') }})</li>
            <li><a routerLink="/robots">/robots</a> ({{ i18n.t('legal.smL4') }})</li>
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class SitemapPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly tools = HUB_TOOLS;
  readonly apps = ECOSYSTEM_APPS;
}

@Component({
  selector: 'app-robots-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('legal.robotsCrumb') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.robotsEyebrow') }}</span>
        <h1>{{ i18n.t('legal.robotsTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.robotsLead') }}</p>
      </div>
    </section>
    <section class="section">
      <div class="container prose card">
        <pre class="mono">User-agent: *
Allow: /

Sitemap: https://keshavsingh.in/sitemap.xml</pre>
        <p>{{ i18n.t('legal.robots1') }} <a routerLink="/sitemap">{{ i18n.t('legal.robotsHtml') }}</a> {{ i18n.t('legal.robots2') }} <a href="/sitemap.xml">sitemap.xml</a>.</p>
      </div>
    </section>
  `,
})
export class RobotsPageComponent {
  readonly i18n = inject(I18nHubService);
}

@Component({
  selector: 'app-data-deletion-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <a routerLink="/privacy-policy">{{ i18n.t('legal.privacyCrumb') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('footer.dataDeletion') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.rightsEyebrow') }}</span>
        <h1>{{ i18n.t('legal.deletionTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.deletionLead') }}</p>
      </div>
    </section>
    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>1. इकोसिस्टम खाते (id.keshavsingh.in / admin.keshavsingh.in)</h2>
        <p>साइन-इन किए उपयोगकर्ता जुड़े हुए सेशन देख सकते हैं, पासकी हटा सकते हैं, AnimStudio सेटिंग में YouTube OAuth टोकन हटा सकते हैं, या केंद्रीय एडमिन डैशबोर्ड से सीधे खाता हटाने का अनुरोध भेज सकते हैं।</p>
        <h2>2. FamSphere मोबाइल ऐप और संपर्क संदेश</h2>
        <p>FamSphere अनइंस्टॉल करते ही फ़ोन पर सहेजा डेटा तुरंत हट जाता है। हमारे सर्वर पर एन्क्रिप्ट करके रखे परिवार के रिकॉर्ड या संपर्क फ़ॉर्म के संदेश हटवाने के लिए <a href="mailto:keshavsingh4522@gmail.com">keshavsingh4522&#64;gmail.com</a> पर लिखें, या हमारे <a routerLink="/contact">संपर्क फ़ॉर्म</a> में "गोपनीयता अनुरोध" विषय चुनें।</p>
        } @else {
        <h2>1. Ecosystem Accounts (id.keshavsingh.in / admin.keshavsingh.in)</h2>
        <p>Authenticated users can review connected sessions, revoke passkeys, disconnect YouTube OAuth tokens inside AnimStudio Settings, or submit an account deletion ticket directly in the central Admin dashboard.</p>
        <h2>2. FamSphere Mobile App &amp; Contact Messages</h2>
        <p>Uninstalling FamSphere removes local on-device caches immediately. To purge any stored family circle records or contact form inquiries encrypted on our server, write to <a href="mailto:keshavsingh4522@gmail.com">keshavsingh4522&#64;gmail.com</a> or use our <a routerLink="/contact">Contact Form</a> selecting "Privacy / Data Deletion Request".</p>
        }
      </div>
    </section>
  `,
})
export class DataDeletionPageComponent {
  readonly i18n = inject(I18nHubService);
}

@Component({
  selector: 'app-resume-bridge-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('legal.resumeCrumb') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('legal.resumeEyebrow') }}</span>
        <h1>{{ i18n.t('pages.resumeTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.resumeLead') }}</p>
      </div>
    </section>
    <section class="section">
      <div class="container prose card">
        <h2>{{ i18n.t('legal.resumeWhy') }}</h2>
        <p>{{ i18n.t('legal.resumeText') }}</p>
        <div class="pill-bar" style="margin-top: 1rem;">
          <a href="https://portfolio.keshavsingh.in/resume" target="_blank" rel="noopener noreferrer" class="btn btn-primary">{{ i18n.t('legal.resumeBtn1') }}</a>
          <a href="https://portfolio.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-outline">{{ i18n.t('legal.resumeBtn2') }}</a>
          <a routerLink="/" class="btn btn-outline">{{ i18n.t('legal.resumeBtn3') }}</a>
        </div>
      </div>
    </section>
  `,
})
export class ResumeBridgePageComponent {
  readonly i18n = inject(I18nHubService);
}

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="section">
      <div class="container nf">
        <span class="nf-code gradient-text">404</span>
        <h1>{{ i18n.t('legal.nfTitle') }}</h1>
        <p class="lead">{{ i18n.t('legal.nf1') }} <kbd>Ctrl</kbd> + <kbd>K</kbd> {{ i18n.t('legal.nf2') }}</p>
        <div class="cta-row nf-actions">
          <a routerLink="/" class="btn btn-primary"><app-icon name="arrow" [size]="16" /> {{ i18n.t('nav.home') }}</a>
          <a routerLink="/apps" class="btn btn-outline"><app-icon name="sparkles" [size]="16" /> {{ i18n.t('nav.apps') }}</a>
          <a routerLink="/tools" class="btn btn-outline"><app-icon name="calculator" [size]="16" /> {{ i18n.t('nav.tools') }}</a>
          <a routerLink="/sitemap" class="btn btn-outline"><app-icon name="globe" [size]="16" /> {{ i18n.t('footer.sitemap') }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .nf { text-align: center; display: grid; justify-items: center; gap: 0.5rem; padding-block: clamp(1rem, 6vw, 3rem); }
    .nf-code { font-size: clamp(4.5rem, 16vw, 8rem); font-weight: 800; line-height: 1; letter-spacing: -0.05em; }
    .nf h1 { margin: 0; font-size: var(--fs-h1); }
    .nf-actions { justify-content: center; margin-top: 1rem; }
    kbd { font-family: inherit; font-size: 0.8em; padding: 0.1rem 0.4rem; border: 1px solid var(--border); border-radius: 6px; }
  `,
})
export class NotFoundPageComponent {
  readonly i18n = inject(I18nHubService);
}
