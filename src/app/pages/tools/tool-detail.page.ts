import { Component, OnInit, WritableSignal, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HUB_TOOLS } from '../../data/creators-plans.catalog';
import { localizeTool } from '../../data/creators-plans.catalog.hi';
import { panchangTerm } from '../../data/panchang-terms';
import { I18nHubService } from '../../services/i18n-hub.service';
import { SeoHubService } from '../../services/seo-hub.service';
import { toolSchema } from '../../services/structured-data';
import { IconComponent } from '../../ui/icon.component';
import {
  GeoTier,
  NicheTier,
  ShortBeatInput,
  analyzeShortPacing,
  calculatePanchangWindows,
  calculateVedicLunarLimbs,
  calculateYouTubeEarnings,
  todayIsoDate,
} from '../../utils/tools-math';

@Component({
  selector: 'app-tool-detail-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent],
  template: `
    @if (tool(); as item) {
      <section class="page-header">
        <div class="container">
          <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')">
            <a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <a routerLink="/tools">{{ i18n.t('nav.tools') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('items.tools.' + item.slug + '.title', item.title) }}</span>
          </nav>
          <span class="eyebrow">{{ i18n.t('items.tools.' + item.slug + '.badge', item.badge) }}</span>
          <h1>{{ i18n.t('items.tools.' + item.slug + '.title', item.title) }}</h1>
          <p class="lead">{{ i18n.t('items.tools.' + item.slug + '.shortDesc', item.shortDesc) }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container tool-shell">
          <!-- Tool 1: YouTube Earnings & YPP Estimator -->
          @if (item.slug === 'youtube-earnings-estimator') {
            <div class="card tool-widget">
              <h2>{{ i18n.t('toolDetail.ytHeading') }}</h2>
              <div class="grid-2">
                <div class="form-grid">
                  <div class="field">
                    <label for="yt-long">{{ i18n.t('toolDetail.ytLong') }}</label>
                    <input id="yt-long" type="number" min="0" step="1000" class="input"
                      [attr.aria-invalid]="bad('yt-long') ? 'true' : null" [attr.aria-describedby]="bad('yt-long') ? 'yt-long-err' : null"
                      [ngModel]="ytLongViews()" (ngModelChange)="setCount('yt-long', ytLongViews, $event)" />
                    @if (bad('yt-long')) { <p class="field-error" id="yt-long-err">{{ i18n.t('ui.notNegative') }}</p> }
                  </div>
                  <div class="field">
                    <label for="yt-shorts">{{ i18n.t('toolDetail.ytShorts') }}</label>
                    <input id="yt-shorts" type="number" min="0" step="10000" class="input"
                      [attr.aria-invalid]="bad('yt-shorts') ? 'true' : null" [attr.aria-describedby]="bad('yt-shorts') ? 'yt-shorts-err' : null"
                      [ngModel]="ytShortsViews()" (ngModelChange)="setCount('yt-shorts', ytShortsViews, $event)" />
                    @if (bad('yt-shorts')) { <p class="field-error" id="yt-shorts-err">{{ i18n.t('ui.notNegative') }}</p> }
                  </div>
                  <div class="field">
                    <label for="yt-geo">{{ i18n.t('toolDetail.ytGeo') }}</label>
                    <select id="yt-geo" class="select" [ngModel]="ytGeo()" (ngModelChange)="ytGeo.set($event)">
                      <option value="india">{{ i18n.t('toolDetail.geoIndia') }}</option>
                      <option value="mixed">{{ i18n.t('toolDetail.geoMixed') }}</option>
                      <option value="international">{{ i18n.t('toolDetail.geoIntl') }}</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="yt-niche">{{ i18n.t('toolDetail.ytNiche') }}</label>
                    <select id="yt-niche" class="select" [ngModel]="ytNiche()" (ngModelChange)="ytNiche.set($event)">
                      <option value="entertainment">{{ i18n.t('toolDetail.nicheEnt') }}</option>
                      <option value="devotional">{{ i18n.t('toolDetail.nicheDev') }}</option>
                      <option value="tech-dev">{{ i18n.t('toolDetail.nicheTech') }}</option>
                      <option value="finance-edu">{{ i18n.t('toolDetail.nicheFin') }}</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="yt-sponsors">{{ i18n.t('toolDetail.ytSponsors') }}</label>
                    <input id="yt-sponsors" type="number" min="0" step="25" class="input"
                      [attr.aria-invalid]="bad('yt-sponsors') ? 'true' : null" [attr.aria-describedby]="bad('yt-sponsors') ? 'yt-sponsors-err' : null"
                      [ngModel]="ytSponsors()" (ngModelChange)="setCount('yt-sponsors', ytSponsors, $event)" />
                    @if (bad('yt-sponsors')) { <p class="field-error" id="yt-sponsors-err">{{ i18n.t('ui.notNegative') }}</p> }
                  </div>
                  <div class="grid-2">
                    <div class="field">
                      <label for="yt-wh">{{ i18n.t('toolDetail.ytWh') }}</label>
                      <input id="yt-wh" type="number" min="0" class="input"
                        [attr.aria-invalid]="bad('yt-wh') ? 'true' : null" [attr.aria-describedby]="bad('yt-wh') ? 'yt-wh-err' : null"
                        [ngModel]="ytWatchHours()" (ngModelChange)="setCount('yt-wh', ytWatchHours, $event)" />
                      @if (bad('yt-wh')) { <p class="field-error" id="yt-wh-err">{{ i18n.t('ui.notNegative') }}</p> }
                    </div>
                    <div class="field">
                      <label for="yt-s90">{{ i18n.t('toolDetail.ytS90') }}</label>
                      <input id="yt-s90" type="number" min="0" step="50000" class="input"
                        [attr.aria-invalid]="bad('yt-s90') ? 'true' : null" [attr.aria-describedby]="bad('yt-s90') ? 'yt-s90-err' : null"
                        [ngModel]="ytShorts90d()" (ngModelChange)="setCount('yt-s90', ytShorts90d, $event)" />
                      @if (bad('yt-s90')) { <p class="field-error" id="yt-s90-err">{{ i18n.t('ui.notNegative') }}</p> }
                    </div>
                  </div>
                </div>

                <div class="results-panel">
                  <h3>{{ i18n.t('toolDetail.ytResults') }}</h3>
                  <div class="kpi-grid">
                    <div class="kpi"><span>{{ i18n.t('toolDetail.kpiTotal') }}</span><strong>{{ usd(ytResult().totalCombinedUsd) }}</strong><small>~{{ i18n.num(ytResult().totalCombinedInr, { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.kpiAdsense') }}</span><strong>{{ usd(ytResult().totalAdSenseUsd) }}</strong><small>{{ i18n.tp('toolDetail.blendedRpm', { v: usd(ytResult().blendedRpmUsd) }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.kpiLongRpm') }}</span><strong>{{ usd(ytResult().calibratedLongRpmUsd) }}</strong><small>{{ i18n.tp('toolDetail.earned', { v: usd(ytResult().longRevenueUsd) }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.kpiShortsRpm') }}</span><strong>{{ usd(ytResult().calibratedShortsRpmUsd) }}</strong><small>{{ i18n.tp('toolDetail.earned', { v: usd(ytResult().shortsRevenueUsd) }) }}</small></div>
                  </div>
                  <div class="progress-block">
                    <div class="prog-row"><span>{{ i18n.t('toolDetail.yppWh') }}</span><strong>{{ i18n.num(ytResult().yppLongProgressPct) }}%</strong></div>
                    <div class="bar"><div class="fill" [style.width.%]="ytResult().yppLongProgressPct"></div></div>
                    <div class="prog-row"><span>{{ i18n.t('toolDetail.yppShorts') }}</span><strong>{{ i18n.num(ytResult().yppShortsProgressPct) }}%</strong></div>
                    <div class="bar"><div class="fill accent" [style.width.%]="ytResult().yppShortsProgressPct"></div></div>
                  </div>
                </div>
              </div>
            </div>
          }

          <!-- Tool 2: Short Hook & 3D Story Pacing Planner -->
          @if (item.slug === 'short-hook-pacing-planner') {
            <div class="card tool-widget">
              <div class="tool-top-bar">
                <h2>{{ i18n.t('toolDetail.shortHeading') }}</h2>
                <div class="pill-bar">
                  <button type="button" class="pill-btn" (click)="loadShortPreset('comedy')">{{ i18n.t('toolDetail.presetComedy') }}</button>
                  <button type="button" class="pill-btn" (click)="loadShortPreset('katha')">{{ i18n.t('toolDetail.presetKatha') }}</button>
                  <button type="button" class="pill-btn" (click)="addBeat()">{{ i18n.t('toolDetail.addBeat') }}</button>
                </div>
              </div>

              <div class="grid-2">
                <div class="beats-editor">
                  <div class="field">
                    <label for="short-title">{{ i18n.t('toolDetail.projectTitle') }}</label>
                    <input id="short-title" class="input" [ngModel]="shortTitle()" (ngModelChange)="shortTitle.set($event)" />
                  </div>
                  <div class="field">
                    <label for="short-wpm">{{ i18n.tp('toolDetail.wpm', { n: i18n.num(shortWpm()) }) }}</label>
                    <input id="short-wpm" type="range" min="100" max="190" [ngModel]="shortWpm()" (ngModelChange)="shortWpm.set(+$event)" />
                  </div>

                  @for (beat of beats(); track $index; let idx = $index) {
                    <fieldset class="beat-row card">
                      <legend class="visually-hidden">{{ i18n.tp('toolDetail.scene', { n: i18n.num(idx + 1) }) }}</legend>
                      <div class="beat-row-head">
                        <strong aria-hidden="true">{{ i18n.tp('toolDetail.scene', { n: i18n.num(idx + 1) }) }}</strong>
                        <span class="beat-time">{{ i18n.tp('toolDetail.beatTime', { s: i18n.num(pacingResult().beatTimings[idx]?.seconds ?? 0), w: i18n.num(pacingResult().beatTimings[idx]?.words ?? 0) }) }}</span>
                        @if (beats().length > 1) {
                          <button type="button" class="btn btn-ghost btn-sm beat-remove" (click)="removeBeat(idx)"
                            [attr.aria-label]="i18n.t('ui.removeScene') + ' ' + (idx + 1)">&#10005; <span class="hide-sm">{{ i18n.t('ui.removeScene') }}</span></button>
                        }
                      </div>
                      <div class="grid-2 beat-pair">
                        <input class="input" [placeholder]="i18n.t('ui.sceneSpeaker')" [attr.aria-label]="i18n.t('ui.sceneSpeaker')" [ngModel]="beat.speaker" (ngModelChange)="updateBeat(idx, 'speaker', $event)" />
                        <select class="select" [attr.aria-label]="i18n.t('ui.sceneEmotion')" [ngModel]="beat.emotion" (ngModelChange)="updateBeat(idx, 'emotion', $event)">
                          <option value="excited">{{ i18n.t('toolDetail.emoExcited') }}</option>
                          <option value="funny">{{ i18n.t('toolDetail.emoFunny') }}</option>
                          <option value="surprised">{{ i18n.t('toolDetail.emoSurprised') }}</option>
                          <option value="calm">{{ i18n.t('toolDetail.emoCalm') }}</option>
                          <option value="sarcastic">{{ i18n.t('toolDetail.emoSarcastic') }}</option>
                        </select>
                      </div>
                      <textarea rows="2" class="textarea beat-line" [placeholder]="i18n.t('ui.sceneLine')" [attr.aria-label]="i18n.t('ui.sceneLine')" [ngModel]="beat.dialogue" (ngModelChange)="updateBeat(idx, 'dialogue', $event)"></textarea>
                      <input class="input" [placeholder]="i18n.t('ui.sceneVisual')" [attr.aria-label]="i18n.t('ui.sceneVisual')" [ngModel]="beat.visualPrompt" (ngModelChange)="updateBeat(idx, 'visualPrompt', $event)" />
                    </fieldset>
                  }
                </div>

                <div class="results-panel">
                  <h3>{{ i18n.t('toolDetail.shortResults') }}</h3>
                  <div class="kpi-grid">
                    <div class="kpi"><span>{{ i18n.t('toolDetail.runtime') }}</span><strong>{{ i18n.tp('toolDetail.seconds', { n: i18n.num(pacingResult().estimatedSeconds) }) }}</strong><small>{{ i18n.t(pacingResult().estimatedSeconds <= 58 ? 'toolDetail.fitsShorts' : 'toolDetail.trimShorts') }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.hookPace') }}</span><strong>{{ i18n.tp('toolDetail.seconds', { n: i18n.num(pacingResult().hookSeconds) }) }}</strong><small>{{ hookStatusText() }}</small></div>
                  </div>
                  <div class="field" style="margin-top: 1rem;">
                    <label for="story-json-out">{{ i18n.t('toolDetail.jsonLabel') }}</label>
                    <textarea id="story-json-out" rows="12" readonly class="textarea mono" [value]="exportedStoryJson()"></textarea>
                  </div>
                  <div class="cta-row">
                    <button type="button" class="btn btn-primary btn-sm" (click)="copyText(exportedStoryJson())">
                      @if (copyState() === 'copied') { <app-icon name="check" [size]="15" /> {{ i18n.t('toolDetail.copied') }} } @else { {{ i18n.t('toolDetail.copyJson') }} }
                    </button>
                    <a href="https://studio.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">{{ i18n.t('toolDetail.openStudio') }}</a>
                  </div>
                  <p class="copy-status" aria-live="polite" [class.copy-failed]="copyState() === 'failed'">
                    @if (copyState() === 'copied') { {{ i18n.t('ui.copied') }} } @else if (copyState() === 'failed') { {{ i18n.t('ui.copyFailed') }} }
                  </p>
                </div>
              </div>
            </div>
          }

          <!-- Tool 3: Vikram Samvat & Sunrise Kaal Calculator -->
          @if (item.slug === 'panchang-samvat-converter') {
            <div class="card tool-widget">
              <div class="tool-top-bar">
                <h2>{{ i18n.t('toolDetail.panHeading') }}</h2>
                <div class="pill-bar" role="group" [attr.aria-label]="i18n.t('toolDetail.sunPresets')">
                  <button type="button" class="pill-btn" [class.active]="isCitySun('06:51', '17:25')" [attr.aria-pressed]="isCitySun('06:51', '17:25')" (click)="setCitySun('06:51', '17:25')">{{ i18n.t('toolDetail.cityDelhi') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isCitySun('06:28', '17:09')" [attr.aria-pressed]="isCitySun('06:28', '17:09')" (click)="setCitySun('06:28', '17:09')">{{ i18n.t('toolDetail.cityVaranasi') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isCitySun('06:52', '17:59')" [attr.aria-pressed]="isCitySun('06:52', '17:59')" (click)="setCitySun('06:52', '17:59')">{{ i18n.t('toolDetail.cityMumbai') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isCitySun('06:23', '17:50')" [attr.aria-pressed]="isCitySun('06:23', '17:50')" (click)="setCitySun('06:23', '17:50')">{{ i18n.t('toolDetail.cityBengaluru') }}</button>
                </div>
              </div>
              <div class="grid-2">
                <div class="form-grid">
                  <div class="field">
                    <label for="pan-date">{{ i18n.t('toolDetail.gregDate') }}</label>
                    <input id="pan-date" type="date" class="input" min="1900-01-01" max="2100-12-31" [ngModel]="panDate()" (ngModelChange)="setPanDate($event)"
                      [attr.aria-invalid]="bad('pan-date') ? 'true' : null" [attr.aria-describedby]="bad('pan-date') ? 'pan-date-err' : null" />
                    @if (bad('pan-date')) { <p class="field-error" id="pan-date-err">{{ i18n.t('ui.invalidDate') }}</p> }
                  </div>
                  <div class="field">
                    <label for="pan-rise">{{ i18n.t('toolDetail.sunrise') }}</label>
                    <input id="pan-rise" type="time" class="input" [ngModel]="panSunrise()" (ngModelChange)="panSunrise.set($event)" />
                  </div>
                  <div class="field">
                    <label for="pan-set">{{ i18n.t('toolDetail.sunset') }}</label>
                    <input id="pan-set" type="time" class="input" [ngModel]="panSunset()" (ngModelChange)="panSunset.set($event)"
                      [attr.aria-invalid]="sunOrderBad() ? 'true' : null" [attr.aria-describedby]="sunOrderBad() ? 'pan-set-err' : null" />
                    @if (sunOrderBad()) { <p class="field-error" id="pan-set-err" role="alert">{{ i18n.t('ui.sunsetBeforeSunrise') }}</p> }
                  </div>
                  <div class="callout">
                    {{ i18n.t('toolDetail.panCallout') }}
                    <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">panchang.keshavsingh.in &#8599;</a>.
                  </div>
                </div>

                <div class="results-panel">
                  <h3>{{ i18n.tp('toolDetail.panResults', { day: term(panResult().weekdayName) }) }}</h3>
                  <div class="kpi-grid">
                    <div class="kpi"><span>{{ i18n.t('toolDetail.vs') }}</span><strong>{{ i18n.tp('toolDetail.vsYear', { y: panResult().vikramSamvat }) }}</strong><small>{{ i18n.t('toolDetail.vsNote') }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.se') }}</span><strong>{{ i18n.tp('toolDetail.seYear', { y: panResult().shakaSamvat }) }}</strong><small>{{ i18n.t('toolDetail.seNote') }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.daylight') }}</span><strong>{{ i18n.tp('toolDetail.minutes', { n: i18n.num(panResult().dayDurationMinutes) }) }}</strong><small>{{ i18n.tp('toolDetail.slices', { n: i18n.num(panResult().sliceMinutes) }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.abhijit') }}</span><strong>{{ panResult().weekdayIndex === 3 ? i18n.tp('toolDetail.abhijitWed', { w: i18n.clock(panResult().abhijitWindow) }) : i18n.clock(panResult().abhijitWindow) }}</strong><small>{{ i18n.t('toolDetail.abhijitNote') }}</small></div>
                  </div>
                  <ul class="kaal-list">
                    <li><strong>{{ i18n.t('toolDetail.rahu') }}</strong> <span>{{ i18n.clock(panResult().rahuKaal) }}</span></li>
                    <li><strong>{{ i18n.t('toolDetail.yama') }}</strong> <span>{{ i18n.clock(panResult().yamaganda) }}</span></li>
                    <li><strong>{{ i18n.t('toolDetail.gulika') }}</strong> <span>{{ i18n.clock(panResult().gulikaKaal) }}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          }

          <!-- Tool 6: Lunar Tithi, Paksha & Nakshatra Angle Explorer -->
          @if (item.slug === 'tithi-nakshatra-lunar-phase-calculator') {
            <div class="card tool-widget">
              <div class="tool-top-bar">
                <h2>{{ i18n.t('toolDetail.lunarHeading') }}</h2>
                <div class="pill-bar" role="group" [attr.aria-label]="i18n.t('toolDetail.lunarPresets')">
                  <button type="button" class="pill-btn" [class.active]="isLunar(208.4, 334.4)" [attr.aria-pressed]="isLunar(208.4, 334.4)" (click)="setLunarPreset(208.4, 334.4)">{{ term('Shukla Ekadashi') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isLunar(212.0, 26.0)" [attr.aria-pressed]="isLunar(212.0, 26.0)" (click)="setLunarPreset(212.0, 26.0)">{{ i18n.t('toolDetail.kartikPurnima') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isLunar(198.5, 196.2)" [attr.aria-pressed]="isLunar(198.5, 196.2)" (click)="setLunarPreset(198.5, 196.2)">{{ i18n.t('toolDetail.diwaliAmavasya') }}</button>
                  <button type="button" class="pill-btn" [class.active]="isLunar(312.0, 293.0)" [attr.aria-pressed]="isLunar(312.0, 293.0)" (click)="setLunarPreset(312.0, 293.0)">{{ term('Krishna Chaturdashi') }}</button>
                </div>
              </div>
              <div class="grid-2">
                <div class="form-grid">
                  <div class="field">
                    <label for="ved-sun">{{ i18n.t('toolDetail.sunLon') }} (&lambda;<sub>{{ i18n.t('toolDetail.sun') }}</sub>: 0&deg;–360&deg;)</label>
                    <input id="ved-sun" type="number" min="0" max="360" step="0.5" class="input" [attr.aria-invalid]="bad('ved-sun') ? 'true' : null" [attr.aria-describedby]="bad('ved-sun') ? 'ved-sun-err' : null"
                      [ngModel]="sunLon()" (ngModelChange)="setLongitude('ved-sun', sunLon, $event)" />
                    @if (bad('ved-sun')) { <p class="field-error" id="ved-sun-err">{{ i18n.t('ui.longitudeRange') }}</p> }
                  </div>
                  <div class="field">
                    <label for="ved-moon">{{ i18n.t('toolDetail.moonLon') }} (&lambda;<sub>{{ i18n.t('toolDetail.moon') }}</sub>: 0&deg;–360&deg;)</label>
                    <input id="ved-moon" type="number" min="0" max="360" step="0.5" class="input" [attr.aria-invalid]="bad('ved-moon') ? 'true' : null" [attr.aria-describedby]="bad('ved-moon') ? 'ved-moon-err' : null"
                      [ngModel]="moonLon()" (ngModelChange)="setLongitude('ved-moon', moonLon, $event)" />
                    @if (bad('ved-moon')) { <p class="field-error" id="ved-moon-err">{{ i18n.t('ui.longitudeRange') }}</p> }
                  </div>
                  <div class="callout">
                    <strong>{{ i18n.t('toolDetail.formula') }}</strong> {{ i18n.t('toolDetail.tithi') }} = &lfloor;(&lambda;<sub>{{ i18n.t('toolDetail.moon') }}</sub> &minus; &lambda;<sub>{{ i18n.t('toolDetail.sun') }}</sub>) / 12&deg;&rfloor; + 1 &middot;
                    {{ i18n.t('toolDetail.nakshatra') }} = &lfloor;&lambda;<sub>{{ i18n.t('toolDetail.moon') }}</sub> / 13&deg;20&prime;&rfloor; + 1.
                  </div>
                </div>

                <div class="results-panel">
                  <h3>{{ i18n.t('toolDetail.lunarResults') }}</h3>
                  <div class="kpi-grid">
                    <div class="kpi"><span>{{ i18n.tp('toolDetail.activeTithi', { n: i18n.num(lunarResult().tithiNumber) }) }}</span><strong>{{ term(lunarResult().tithiName) }}</strong><small>{{ term(lunarResult().paksha) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.elongation') }}</span><strong>{{ i18n.num(lunarResult().elongationDeg) }}&deg;</strong><small>{{ i18n.tp('toolDetail.elapsed', { p: i18n.num(lunarResult().tithiElapsedPct), d: i18n.num(lunarResult().degreesToNextTithi) }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.tp('toolDetail.activeNak', { n: i18n.num(lunarResult().nakshatraNumber) }) }}</span><strong>{{ term(lunarResult().nakshatraName) }}</strong><small>{{ i18n.tp('toolDetail.pada', { n: i18n.num(lunarResult().nakshatraPada) }) }}</small></div>
                    <div class="kpi"><span>{{ i18n.t('toolDetail.yogaKarana') }}</span><strong>{{ term(lunarResult().yogaName) }}</strong><small>{{ i18n.tp('toolDetail.karana', { k: term(lunarResult().karanaName) }) }}</small></div>
                  </div>
                </div>
              </div>
            </div>
          }

          <!-- Editorial Context, Instructions, Worked Example, Methodology & FAQs -->
          <div class="prose tool-editorial">
            <h2>{{ i18n.t('toolDetail.why') }}</h2>
            <p>{{ item.whyUseful }}</p>

            <h2>{{ i18n.t('toolDetail.steps') }}</h2>
            <ol>
              @for (step of item.howToUse; track $index) {
                <li>{{ step }}</li>
              }
            </ol>

            <h2>{{ i18n.t('toolDetail.method') }}</h2>
            <ul>
              @for (note of item.methodology; track $index) {
                <li>{{ note }}</li>
              }
            </ul>

            <h2>{{ i18n.tp('toolDetail.example', { title: item.workedExample.title }) }}</h2>
            <div class="card faq-card">
              <p><strong>{{ i18n.t('toolDetail.scenario') }}</strong> {{ item.workedExample.scenario }}</p>
              <ol>
                @for (s of item.workedExample.steps; track $index) {
                  <li>{{ s }}</li>
                }
              </ol>
              <p style="margin-bottom: 0;"><strong>{{ i18n.t('toolDetail.takeaway') }}</strong> {{ item.workedExample.takeaway }}</p>
            </div>

            <h2>{{ i18n.t('toolDetail.faqs') }}</h2>
            @for (faq of item.faqs; track $index) {
              <div class="card faq-card">
                <h3>{{ faq.question }}</h3>
                <p>{{ faq.answer }}</p>
              </div>
            }

            <div class="cta-row">
              <a [routerLink]="['/apps', item.relatedAppSlug]" class="btn btn-outline btn-sm">{{ i18n.t('toolDetail.relatedApp') }}</a>
              <a routerLink="/tools" class="btn btn-outline btn-sm">{{ i18n.t('toolDetail.allTools') }}</a>
            </div>
          </div>
        </div>
      </section>
    } @else {
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <span class="empty-ico" aria-hidden="true"><app-icon name="calculator" [size]="26" /></span>
            <h1 class="nf-title">{{ i18n.t('toolDetail.notFound') }}</h1>
            <p>{{ i18n.t('ui.toolNotFound') }}</p>
            <ul class="nf-list">
              @for (t of allTools; track t.slug) {
                <li><a [routerLink]="['/tools', t.slug]">{{ i18n.t('items.tools.' + t.slug + '.title', t.title) }}</a></li>
              }
            </ul>
            <a routerLink="/tools" class="btn btn-primary">{{ i18n.t('toolDetail.toolsHub') }}</a>
          </div>
        </div>
      </section>
    }
  `,
  styles: `
    .tool-shell { display: grid; gap: 2.25rem; }
    .tool-widget h2 { margin-top: 0; font-size: 1.35rem; margin-bottom: 1.15rem; }
    .tool-top-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
    .results-panel { align-self: start; background: var(--surface-alt); border-radius: 12px; padding: 1.2rem; border: 1px solid var(--border-soft); }
    .results-panel h3 { margin-top: 0; font-size: 1.05rem; margin-bottom: 0.85rem; }
    .kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
    .kpi { background: var(--surface); border: 1px solid var(--border-soft); border-radius: 10px; padding: 0.75rem; display: flex; flex-direction: column; gap: 0.15rem; }
    .kpi span { font-size: 0.76rem; color: var(--text-subtle); font-weight: 600; text-transform: uppercase; }
    .kpi strong { font-size: 1.15rem; color: var(--primary); word-break: break-word; }
    .kpi small { font-size: 0.78rem; color: var(--text-muted); }
    .progress-block { margin-top: 1rem; display: grid; gap: 0.55rem; }
    .prog-row { display: flex; justify-content: space-between; font-size: 0.85rem; }
    .bar { height: 8px; border-radius: 999px; background: var(--surface-muted); overflow: hidden; }
    .fill { height: 100%; background: var(--primary); transition: width 180ms ease; }
    .fill.accent { background: var(--accent); }
    .beats-editor { display: grid; gap: 0.75rem; }
    .beat-row { display: grid; gap: 0.55rem; padding: 0.9rem; margin: 0; min-width: 0; }
    .beat-row-head { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
    .beat-row-head strong { color: var(--text); }
    .beat-time { margin-left: auto; }
    .beat-remove { padding: 0.25rem 0.55rem; }
    .beat-remove:hover { color: var(--danger); background: var(--danger-soft); }
    .beat-pair { gap: 0.55rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); }
    .beat-line { min-height: 4.5rem; }
    .copy-status { margin: 0.5rem 0 0; min-height: 1.2em; font-size: 0.85rem; color: var(--success); }
    .copy-status.copy-failed { color: var(--danger); }
    .nf-title { margin: 0; font-size: var(--fs-h2); }
    .nf-list { list-style: none; padding: 0; margin: 0 0 0.75rem; display: grid; gap: 0.35rem; }
    @media (min-width: 900px) { .results-panel { position: sticky; top: 84px; } }
    @media (max-width: 480px) { .hide-sm { display: none; } }
    .kaal-list { list-style: none; padding: 0; margin: 1rem 0 0; display: grid; gap: 0.55rem; }
    .kaal-list li { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; padding: 0.55rem 0.75rem; background: var(--surface); border-radius: 8px; border: 1px solid var(--border-soft); font-size: 0.88rem; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 0.65rem; margin-top: 1rem; }
    .faq-card { margin-bottom: 0.85rem; }
    .faq-card h3 { margin-top: 0; }
    @media (max-width: 520px) { .kpi-grid { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class ToolDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoHubService);
  readonly i18n = inject(I18nHubService);

  readonly tool = computed(() => {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    const found = HUB_TOOLS.find((t) => t.slug === slug);
    return found ? localizeTool(found, this.i18n.locale()) : null;
  });

  readonly allTools = HUB_TOOLS;
  readonly copyState = signal<'idle' | 'copied' | 'failed'>('idle');
  /** Ids of inputs whose last typed value was rejected. */
  private readonly invalid = signal<ReadonlySet<string>>(new Set());

  // Tool 1 signals
  readonly ytLongViews = signal(45000);
  readonly ytShortsViews = signal(350000);
  readonly ytGeo = signal<GeoTier>('mixed');
  readonly ytNiche = signal<NicheTier>('tech-dev');
  readonly ytSponsors = signal(150);
  readonly ytWatchHours = signal(2200);
  readonly ytShorts90d = signal(2400000);

  readonly ytResult = computed(() =>
    calculateYouTubeEarnings({
      monthlyLongViews: this.ytLongViews(),
      monthlyShortsViews: this.ytShortsViews(),
      geoTier: this.ytGeo(),
      nicheTier: this.ytNiche(),
      monthlySponsorsUsd: this.ytSponsors(),
      currentWatchHours: this.ytWatchHours(),
      currentShorts90dViews: this.ytShorts90d(),
    }),
  );

  // Tool 2 signals
  readonly shortTitle = signal('Funny Level 1 to 3: Wifi Band When Exam Result Drops');
  readonly shortWpm = signal(145);
  readonly beats = signal<ShortBeatInput[]>([
    {
      speaker: 'Papa',
      emotion: 'excited',
      dialogue: 'Beta exam result link khul gaya, aaj ghar ka WiFi full speed chal raha hai!',
      visualPrompt: '3D animated cartoon dad excitedly holding a smartphone in colorful living room',
    },
    {
      speaker: 'Son',
      emotion: 'surprised',
      dialogue: 'Papa bas 48 percent hai, router abhi band kar do warna neighbour auntie dekh legi!',
      visualPrompt: '3D animated boy with jaw-drop exaggerated cartoon reaction eyeing the WiFi router',
    },
    {
      speaker: 'Dad',
      emotion: 'sarcastic',
      dialogue: 'Chalo beta kam se kam chappal ki speed toh aaj 5G se bhi tez hogi!',
      visualPrompt: 'Cartoon comic freeze frame with dramatic zoom on dad raising eyebrow humorously',
    },
  ]);

  readonly pacingResult = computed(() => analyzeShortPacing(this.beats(), this.shortWpm()));
  readonly exportedStoryJson = computed(() =>
    JSON.stringify(
      {
        title: this.shortTitle(),
        aspectRatio: '9:16',
        estimatedSeconds: this.pacingResult().estimatedSeconds,
        scenes: this.beats().map((b, i) => ({
          sceneNumber: i + 1,
          speaker: b.speaker,
          emotion: b.emotion,
          narration: b.dialogue,
          visualPrompt: b.visualPrompt,
          targetSeconds: this.pacingResult().beatTimings[i]?.seconds ?? 3,
        })),
      },
      null,
      2,
    ),
  );

  // Tool 3 signals (dynamically initialized to today's date)
  readonly panDate = signal(todayIsoDate());
  readonly panSunrise = signal('06:51');
  readonly panSunset = signal('17:25');
  readonly sunOrderBad = computed(() => {
    const [rh, rm] = this.panSunrise().split(':').map(Number);
    const [sh, sm] = this.panSunset().split(':').map(Number);
    if ([rh, rm, sh, sm].some((v) => !Number.isFinite(v))) return false;
    return sh * 60 + sm <= rh * 60 + rm;
  });
  readonly panResult = computed(() => calculatePanchangWindows(this.panDate(), this.panSunrise(), this.panSunset()));

  // Tool 6 signals (Vedic Lunar Limbs)
  readonly sunLon = signal(208.4);
  readonly moonLon = signal(334.4);
  readonly lunarResult = computed(() => calculateVedicLunarLimbs(this.sunLon(), this.moonLon()));

  ngOnInit(): void {
    const item = this.tool();
    if (item) {
      this.seo.update({
        localized: () => {
          if (!this.i18n.isHindi()) return { title: `${item.title} | Free Interactive Tool — keshavsingh.in`, description: item.shortDesc };
          const k = `items.tools.${item.slug}`;
          return {
            title: this.i18n.tp('toolDetail.seoTitle', { title: this.i18n.t(k + '.title', item.title) }),
            description: this.i18n.t(k + '.shortDesc', item.shortDesc),
          };
        },
        title: `${item.title} | Free Interactive Tool — keshavsingh.in`,
        description: item.shortDesc,
        path: `/tools/${item.slug}`,
        crumbName: item.title,
        schema: toolSchema(item),
      });
    }
  }

  /** Panchang names (tithi, nakshatra, weekday…) in the active language. */
  term(name: string): string {
    return panchangTerm(name, this.i18n.locale());
  }

  usd(value: number): string {
    return this.i18n.num(value, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  readonly hookStatusText = computed(() => {
    const s = this.pacingResult().hookStatus;
    return this.i18n.t(s.startsWith('Tight') ? 'toolDetail.hookTight' : s.startsWith('Moderate') ? 'toolDetail.hookModerate' : 'toolDetail.hookSlow');
  });

  bad(id: string): boolean {
    return this.invalid().has(id);
  }

  private flag(id: string, isBad: boolean): void {
    this.invalid.update((cur) => {
      if (cur.has(id) === isBad) return cur;
      const next = new Set(cur);
      if (isBad) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  /** Counts must be non-negative numbers; anything else is flagged and treated as 0. */
  setCount(id: string, target: WritableSignal<number>, raw: unknown): void {
    const n = Number(raw);
    const ok = raw !== '' && raw !== null && Number.isFinite(n) && n >= 0;
    this.flag(id, raw !== '' && raw !== null && !ok);
    target.set(ok ? n : 0);
  }

  /** Ecliptic longitudes must be in 0–360°; out-of-range input is flagged and clamped. */
  setLongitude(id: string, target: WritableSignal<number>, raw: unknown): void {
    const n = Number(raw);
    const ok = raw !== '' && raw !== null && Number.isFinite(n) && n >= 0 && n <= 360;
    this.flag(id, !ok);
    target.set(Number.isFinite(n) ? Math.min(360, Math.max(0, n)) : 0);
  }

  setPanDate(value: string): void {
    const ok = /^\d{4}-\d{2}-\d{2}$/.test(value ?? '') && value >= '1900-01-01' && value <= '2100-12-31';
    this.flag('pan-date', !ok);
    if (ok) this.panDate.set(value);
  }

  isCitySun(rise: string, set: string): boolean {
    return this.panSunrise() === rise && this.panSunset() === set;
  }

  isLunar(sun: number, moon: number): boolean {
    return this.sunLon() === sun && this.moonLon() === moon;
  }

  setCitySun(rise: string, set: string): void {
    this.panSunrise.set(rise);
    this.panSunset.set(set);
  }

  setLunarPreset(sun: number, moon: number): void {
    this.flag('ved-sun', false);
    this.flag('ved-moon', false);
    this.sunLon.set(sun);
    this.moonLon.set(moon);
  }

  loadShortPreset(preset: 'comedy' | 'katha'): void {
    if (preset === 'katha') {
      this.shortTitle.set('Satya Ki Shakti: Raja Harishchandra 40s Reflection');
      this.beats.set([
        {
          speaker: 'Sutradhar',
          emotion: 'calm',
          dialogue: 'Jab sab kuch chhut jaaye tab bhi jo satya na chhode, wahi itihaas mein amar hota hai.',
          visualPrompt: 'Golden sunrise river ghats of ancient Kashi with serene temple bells in 3D animation',
        },
        {
          speaker: 'Vishwamitra',
          emotion: 'surprised',
          dialogue: 'Rajan, ghor kasht mein bhi aapne apna vachan nahi toda — aapki satyanishtha teeno lokon mein prashansaniya hai.',
          visualPrompt: 'Radiant sage blessing humble king bathed in warm celestial light and floating flower petals',
        },
      ]);
      return;
    }
    this.shortTitle.set('Funny Level 1 to 3: Wifi Band When Exam Result Drops');
    this.beats.set([
      {
        speaker: 'Papa',
        emotion: 'excited',
        dialogue: 'Beta exam result link khul gaya, aaj ghar ka WiFi full speed chal raha hai!',
        visualPrompt: '3D animated cartoon dad excitedly holding a smartphone in colorful living room',
      },
      {
        speaker: 'Son',
        emotion: 'surprised',
        dialogue: 'Papa bas 48 percent hai, router abhi band kar do warna neighbour auntie dekh legi!',
        visualPrompt: '3D animated boy with jaw-drop exaggerated cartoon reaction eyeing the WiFi router',
      },
    ]);
  }

  addBeat(): void {
    this.beats.update((list) => [
      ...list,
      {
        speaker: this.i18n.t('toolDetail.newSpeaker'),
        emotion: 'funny',
        dialogue: this.i18n.t('toolDetail.newLine'),
        visualPrompt: 'Expressive 3D cartoon close-up reaction frame',
      },
    ]);
  }

  removeBeat(index: number): void {
    this.beats.update((list) => (list.length > 1 ? list.filter((_, i) => i !== index) : list));
  }

  updateBeat(index: number, field: keyof ShortBeatInput, value: string): void {
    this.beats.update((list) => list.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)));
  }

  copyText(payload: string): void {
    const done = (state: 'copied' | 'failed') => {
      this.copyState.set(state);
      if (state === 'copied') setTimeout(() => this.copyState.set('idle'), 2500);
    };
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      done('failed');
      return;
    }
    navigator.clipboard.writeText(payload).then(
      () => done('copied'),
      () => done('failed'),
    );
  }
}
