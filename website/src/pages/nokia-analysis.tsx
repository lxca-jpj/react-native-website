import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import styles from './nokia-analysis.module.css';

const CURRENT_PRICE = 16.46;
const PREV_CLOSE = 15.47;
const PRICE_CHANGE = CURRENT_PRICE - PREV_CLOSE;
const PRICE_CHANGE_PCT = (PRICE_CHANGE / PREV_CLOSE) * 100;

const LOW_52W = 4.0;
const HIGH_52W = 16.625;

const TARGET_LOW = 9.31;
const TARGET_AVG = 13.13;
const TARGET_HIGH = 17.35;

const ANALYSTS = {buy: 8, hold: 2, sell: 1};
const TOTAL_ANALYSTS = ANALYSTS.buy + ANALYSTS.hold + ANALYSTS.sell;

function pctDiff(target: number) {
  return ((target - CURRENT_PRICE) / CURRENT_PRICE) * 100;
}

function range52Pct() {
  return ((CURRENT_PRICE - LOW_52W) / (HIGH_52W - LOW_52W)) * 100;
}

function gaugePosition(price: number) {
  const min = TARGET_LOW - 2;
  const max = TARGET_HIGH + 2;
  return Math.max(0, Math.min(100, ((price - min) / (max - min)) * 100));
}

export default function NokiaAnalysis() {
  return (
    <Layout
      description="Analyse de l'action Nokia (NOK) - Estimations de prix 2026"
      wrapperClassName="">
      <Head>
        <title>Nokia (NOK) - Analyse Action 2026</title>
        <meta property="og:title" content="Nokia (NOK) - Analyse Action 2026" />
      </Head>

      <div className={styles.dashboard}>
        <div className={styles.container}>
          {/* Header */}
          <header className={styles.header}>
            <div className={styles.nokiaLogo}>NYSE : NOK</div>
            <h1 className={styles.title}>Nokia Corporation</h1>
            <p className={styles.subtitle}>
              Analyse fondamentale & estimations de prix 2026
            </p>
            <p className={styles.lastUpdate}>
              Derniere mise a jour : 27 mai 2026
            </p>
          </header>

          {/* Price Hero */}
          <div className={styles.priceHero}>
            <div className={styles.priceMain}>
              <span className={styles.priceLabel}>Cours actuel</span>
              <div className={styles.priceValue}>
                {CURRENT_PRICE.toFixed(2)}
                <span className={styles.priceCurrency}>USD</span>
              </div>
              <div
                className={`${styles.priceChange} ${PRICE_CHANGE >= 0 ? styles.priceUp : styles.priceDown}`}>
                {PRICE_CHANGE >= 0 ? '▲' : '▼'}{' '}
                {Math.abs(PRICE_CHANGE).toFixed(2)} (
                {PRICE_CHANGE_PCT >= 0 ? '+' : ''}
                {PRICE_CHANGE_PCT.toFixed(2)}%)
              </div>
            </div>
            <div className={styles.priceStats}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Cap. Marche</div>
                <div className={styles.statValue}>$58.7B</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>P/E Ratio</div>
                <div className={styles.statValue}>68x</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Dividende</div>
                <div className={styles.statValue}>0.77%</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>YTD</div>
                <div className={styles.statValue}>+60%</div>
              </div>
            </div>
          </div>

          {/* 52-week range */}
          <div className={styles.card} style={{marginBottom: '2rem'}}>
            <div className={styles.cardTitle}>
              <span className={styles.cardIcon}>📊</span> Range 52 Semaines
            </div>
            <div className={styles.rangeBar}>
              <div
                className={styles.rangePointer}
                style={{left: `${range52Pct()}%`}}
              />
            </div>
            <div className={styles.rangeLabels}>
              <span>
                ${LOW_52W.toFixed(2)} <small>(Plus bas)</small>
              </span>
              <span>
                ${CURRENT_PRICE.toFixed(2)} <small>(Actuel)</small>
              </span>
              <span>
                ${HIGH_52W.toFixed(2)} <small>(Plus haut)</small>
              </span>
            </div>
          </div>

          {/* Two column: Target Prices + Analyst Ratings */}
          <div className={styles.gridTwo}>
            {/* Target Prices */}
            <div className={styles.card}>
              <div className={styles.cardTitle}>
                <span className={styles.cardIcon}>🎯</span> Objectifs de prix
                analystes
              </div>
              <div className={styles.gaugeContainer}>
                <div className={styles.gaugeBar}>
                  <div
                    className={styles.gaugeFill}
                    style={{width: '100%'}}
                  />
                  {/* Low marker */}
                  <div
                    className={styles.gaugeMarker}
                    style={{
                      left: `${gaugePosition(TARGET_LOW)}%`,
                      background: '#ef5350',
                    }}>
                    <span className={styles.gaugeMarkerLabel}>
                      ${TARGET_LOW}
                    </span>
                  </div>
                  {/* Average marker */}
                  <div
                    className={styles.gaugeMarker}
                    style={{
                      left: `${gaugePosition(TARGET_AVG)}%`,
                      background: '#ffd740',
                    }}>
                    <span className={styles.gaugeMarkerLabel}>
                      ${TARGET_AVG}
                    </span>
                  </div>
                  {/* High marker */}
                  <div
                    className={styles.gaugeMarker}
                    style={{
                      left: `${gaugePosition(TARGET_HIGH)}%`,
                      background: '#69f0ae',
                    }}>
                    <span className={styles.gaugeMarkerLabel}>
                      ${TARGET_HIGH}
                    </span>
                  </div>
                  {/* Current price marker */}
                  <div
                    className={styles.gaugeMarker}
                    style={{
                      left: `${gaugePosition(CURRENT_PRICE)}%`,
                      background: '#ffffff',
                      width: '6px',
                      boxShadow: '0 0 15px rgba(255,255,255,0.8)',
                    }}>
                    <span
                      className={styles.gaugeMarkerLabel}
                      style={{color: '#fff', fontWeight: 800}}>
                      Actuel ${CURRENT_PRICE}
                    </span>
                  </div>
                </div>

                <div className={styles.targetPrices}>
                  <div className={styles.targetItem}>
                    <div className={styles.targetLabel}>Objectif bas</div>
                    <div
                      className={`${styles.targetValue} ${styles.targetLow}`}>
                      ${TARGET_LOW}
                    </div>
                    <div
                      className={styles.targetPotential}
                      style={{color: '#ef5350'}}>
                      {pctDiff(TARGET_LOW).toFixed(1)}%
                    </div>
                  </div>
                  <div className={styles.targetItem}>
                    <div className={styles.targetLabel}>Objectif moyen</div>
                    <div
                      className={`${styles.targetValue} ${styles.targetAvg}`}>
                      ${TARGET_AVG}
                    </div>
                    <div
                      className={styles.targetPotential}
                      style={{color: '#ffd740'}}>
                      {pctDiff(TARGET_AVG).toFixed(1)}%
                    </div>
                  </div>
                  <div className={styles.targetItem}>
                    <div className={styles.targetLabel}>Objectif haut</div>
                    <div
                      className={`${styles.targetValue} ${styles.targetHigh}`}>
                      ${TARGET_HIGH}
                    </div>
                    <div
                      className={styles.targetPotential}
                      style={{color: '#69f0ae'}}>
                      +{pctDiff(TARGET_HIGH).toFixed(1)}%
                    </div>
                  </div>
                </div>

                {/* Verdict */}
                <div
                  className={`${styles.verdict} ${styles.verdictOvervalued}`}>
                  <div className={styles.verdictLabel}>Verdict Valorisation</div>
                  <div className={styles.verdictText}>
                    ⚠️ POTENTIELLEMENT SUREVAL
                  </div>
                  <div className={styles.verdictSub}>
                    Le cours actuel ($16.46) depasse l'objectif moyen des
                    analystes ($13.13) de{' '}
                    {Math.abs(pctDiff(TARGET_AVG)).toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>

            {/* Analyst Ratings */}
            <div className={styles.card}>
              <div className={styles.cardTitle}>
                <span className={styles.cardIcon}>👥</span> Recommandations
                analystes
              </div>
              <div className={styles.ratingsContainer}>
                <div className={styles.ratingRow}>
                  <span className={styles.ratingLabel}>Acheter</span>
                  <div className={styles.ratingBarContainer}>
                    <div
                      className={`${styles.ratingBar} ${styles.ratingBuy}`}
                      style={
                        {
                          '--bar-width': `${(ANALYSTS.buy / TOTAL_ANALYSTS) * 100}%`,
                        } as React.CSSProperties
                      }>
                      {((ANALYSTS.buy / TOTAL_ANALYSTS) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className={styles.ratingCount}>{ANALYSTS.buy}</span>
                </div>
                <div className={styles.ratingRow}>
                  <span className={styles.ratingLabel}>Conserver</span>
                  <div className={styles.ratingBarContainer}>
                    <div
                      className={`${styles.ratingBar} ${styles.ratingHold}`}
                      style={
                        {
                          '--bar-width': `${(ANALYSTS.hold / TOTAL_ANALYSTS) * 100}%`,
                        } as React.CSSProperties
                      }>
                      {((ANALYSTS.hold / TOTAL_ANALYSTS) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className={styles.ratingCount}>{ANALYSTS.hold}</span>
                </div>
                <div className={styles.ratingRow}>
                  <span className={styles.ratingLabel}>Vendre</span>
                  <div className={styles.ratingBarContainer}>
                    <div
                      className={`${styles.ratingBar} ${styles.ratingSell}`}
                      style={
                        {
                          '--bar-width': `${(ANALYSTS.sell / TOTAL_ANALYSTS) * 100}%`,
                        } as React.CSSProperties
                      }>
                      {((ANALYSTS.sell / TOTAL_ANALYSTS) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span className={styles.ratingCount}>{ANALYSTS.sell}</span>
                </div>
              </div>

              <div className={styles.consensusBox}>
                <div className={styles.consensusLabel}>Consensus</div>
                <div className={styles.consensusValue}>
                  ACHAT ({TOTAL_ANALYSTS} analystes)
                </div>
              </div>

              {/* Financial Summary Table */}
              <table className={styles.summaryTable} style={{marginTop: '2rem'}}>
                <tbody>
                  <tr>
                    <td>BPA estime 2026</td>
                    <td>$0.37 - $0.40</td>
                  </tr>
                  <tr>
                    <td>Chiffre d'affaires Q1</td>
                    <td>€4.50 Mds</td>
                  </tr>
                  <tr>
                    <td>Marge brute</td>
                    <td>45.5%</td>
                  </tr>
                  <tr>
                    <td>Cash-flow libre Q1</td>
                    <td>€629M</td>
                  </tr>
                  <tr>
                    <td>Tresorerie nette</td>
                    <td>€3.8 Mds</td>
                  </tr>
                  <tr>
                    <td>Croissance resultat op.</td>
                    <td style={{color: '#69f0ae'}}>+54%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Metrics */}
          <div className={styles.gridThree}>
            <div className={styles.metricCard}>
              <div className={styles.metricIcon}>🤖</div>
              <div className={styles.metricLabel}>Croissance AI & Cloud</div>
              <div className={styles.metricValue} style={{color: '#69f0ae'}}>
                +49%
              </div>
              <div className={styles.metricSub}>
                8% du CA groupe - €1Mds de commandes
              </div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricIcon}>🌐</div>
              <div className={styles.metricLabel}>Croissance Optique</div>
              <div className={styles.metricValue} style={{color: '#42a5f5'}}>
                +20%
              </div>
              <div className={styles.metricSub}>
                Optical + IP Networks +18-20% en 2026
              </div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricIcon}>📈</div>
              <div className={styles.metricLabel}>
                Croissance infra reseau
              </div>
              <div className={styles.metricValue} style={{color: '#7c4dff'}}>
                +12-14%
              </div>
              <div className={styles.metricSub}>
                Objectif releve apres Q1 2026
              </div>
            </div>
          </div>

          {/* Risk Assessment */}
          <div className={styles.card} style={{marginBottom: '2rem'}}>
            <div className={styles.cardTitle}>
              <span className={styles.cardIcon}>⚡</span> Evaluation du risque
            </div>
            <div className={styles.riskMeter}>
              <div className={styles.riskScale}>
                <div className={`${styles.riskBlock} ${styles.riskLow}`}>
                  Faible
                </div>
                <div className={`${styles.riskBlock} ${styles.riskMedium}`}>
                  Modere
                </div>
                <div
                  className={`${styles.riskBlock} ${styles.riskHigh} ${styles.riskActive}`}>
                  Eleve
                </div>
                <div className={`${styles.riskBlock} ${styles.riskVeryHigh}`}>
                  Tres eleve
                </div>
              </div>
              <p className={styles.riskDescription}>
                <strong>Risque Eleve</strong> — L'action se negocie a un P/E de
                68x, bien au-dessus des moyennes sectorielles. Le cours actuel
                depasse de ~25% l'objectif moyen des analystes. La valorisation
                integre deja une forte croissance liee a l'IA. Toute deception
                sur les resultats pourrait entrainer une correction significative.
              </p>
            </div>
          </div>

          {/* Pros & Cons */}
          <div className={styles.prosConsGrid}>
            <div className={styles.card}>
              <div className={styles.cardTitle}>
                <span className={styles.cardIcon}>✅</span> Points forts
              </div>
              <ul className={styles.prosList}>
                <li>
                  <span className={styles.listIcon}>🚀</span>
                  Croissance AI & Cloud explosive (+49%), positionne Nokia comme
                  acteur cle de l'infrastructure IA
                </li>
                <li>
                  <span className={styles.listIcon}>💰</span>
                  Tresorerie nette solide de €3.8 Mds offrant une flexibilite
                  strategique
                </li>
                <li>
                  <span className={styles.listIcon}>📊</span>
                  Resultat operationnel en hausse de 54%, demontrant une forte
                  execution
                </li>
                <li>
                  <span className={styles.listIcon}>🔭</span>
                  Perspectives 2026 relevees : Network Infrastructure +12-14%,
                  Optical/IP +18-20%
                </li>
                <li>
                  <span className={styles.listIcon}>👥</span>
                  Consensus analystes a l'achat (73% recommandent d'acheter)
                </li>
              </ul>
            </div>
            <div className={styles.card}>
              <div className={styles.cardTitle}>
                <span className={styles.cardIcon}>⚠️</span> Points faibles
              </div>
              <ul className={styles.consList}>
                <li>
                  <span className={styles.listIcon}>📉</span>
                  Cours actuel ($16.46) depasse l'objectif moyen des analystes
                  ($13.13) de 25%
                </li>
                <li>
                  <span className={styles.listIcon}>💸</span>
                  P/E de 68x tres eleve — valorisation tendue qui suppose une
                  croissance sans faille
                </li>
                <li>
                  <span className={styles.listIcon}>🎢</span>
                  Hausse de +140% sur un an — risque de correction technique
                  important
                </li>
                <li>
                  <span className={styles.listIcon}>🏷️</span>
                  Rendement du dividende faible (0.77%) peu attractif pour les
                  investisseurs revenus
                </li>
                <li>
                  <span className={styles.listIcon}>🌍</span>
                  Secteur telecom cyclique sensible aux ralentissements des
                  depenses d'investissement
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Verdict Summary */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>
              <span className={styles.cardIcon}>📋</span> Resume de l'analyse
            </div>
            <table className={styles.summaryTable}>
              <tbody>
                <tr>
                  <td>Cours actuel</td>
                  <td>${CURRENT_PRICE.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>Objectif moyen analystes</td>
                  <td style={{color: '#ffd740'}}>${TARGET_AVG}</td>
                </tr>
                <tr>
                  <td>Surcote vs objectif moyen</td>
                  <td style={{color: '#ef5350'}}>
                    +{Math.abs(pctDiff(TARGET_AVG)).toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td>Potentiel haussier (obj. haut)</td>
                  <td style={{color: '#69f0ae'}}>
                    +{pctDiff(TARGET_HIGH).toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td>Potentiel baissier (obj. bas)</td>
                  <td style={{color: '#ef5350'}}>
                    {pctDiff(TARGET_LOW).toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td>Consensus</td>
                  <td style={{color: '#69f0ae'}}>ACHAT</td>
                </tr>
                <tr>
                  <td>Niveau de risque</td>
                  <td style={{color: '#ffcc80'}}>ELEVE</td>
                </tr>
                <tr>
                  <td>Le prix est-il trop haut ?</td>
                  <td style={{color: '#ff8a65'}}>
                    OUI — 25.4% au-dessus de l'objectif moyen
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Sources */}
          <div className={styles.sources}>
            <h3>Sources</h3>
            <a
              href="https://www.marketbeat.com/stocks/NYSE/NOK/forecast/"
              target="_blank"
              rel="noopener noreferrer">
              MarketBeat - Nokia Stock Forecast
            </a>
            <a
              href="https://stockanalysis.com/stocks/nok/forecast/"
              target="_blank"
              rel="noopener noreferrer">
              Stock Analysis - NOK Forecast & Analyst Targets
            </a>
            <a
              href="https://www.tipranks.com/stocks/nok/forecast"
              target="_blank"
              rel="noopener noreferrer">
              TipRanks - Nokia Stock Forecast & Predictions
            </a>
            <a
              href="https://finance.yahoo.com/quote/NOK/"
              target="_blank"
              rel="noopener noreferrer">
              Yahoo Finance - Nokia (NOK)
            </a>
            <a
              href="https://247wallst.com/companies/NOK/price-prediction/"
              target="_blank"
              rel="noopener noreferrer">
              24/7 Wall St - NOK Price Prediction 2025-2026
            </a>
          </div>

          {/* Disclaimer */}
          <div className={styles.disclaimer}>
            <strong>Avertissement :</strong> Cette analyse est fournie a titre
            informatif uniquement et ne constitue pas un conseil en
            investissement. Les performances passees ne garantissent pas les
            resultats futurs. Consultez un conseiller financier avant toute
            decision d'investissement. Donnees au 27 mai 2026.
          </div>
        </div>
      </div>
    </Layout>
  );
}
