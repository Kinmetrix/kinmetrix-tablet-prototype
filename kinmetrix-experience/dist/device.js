/* Kinmetrix unit — connection, calibration, help (staff hub or standalone). */
function deviceReturnSnapshot() {
  return {
    nav: state.nav,
    tab: state.tab,
    stationSignIn: state.stationSignIn ? structuredClone(state.stationSignIn) : null,
    staffSignIn: state.staffSignIn ? structuredClone(state.staffSignIn) : null
  };
}

function visitDevice() {
  if (state.stage === 'live') {
    toast('End the active session before opening device settings.');
    return;
  }
  const teamHubDevice = state.actor === 'coach' && typeof kioskFrameHeaderRoutes === 'function' && !kioskFrameHeaderRoutes();
  if (teamHubDevice) {
    visitTeamHub('device');
    return;
  }
  state.deviceReturnNav = deviceReturnSnapshot();
  state.nav = 'device';
  state.overlay = null;
  render();
  window.scrollTo(0, 0);
}

function deviceUnavailableSetupHint() {
  return state.actor === 'coach'
    ? 'Device unavailable. Open Device in Settings and mark it ready before starting.'
    : 'Device unavailable. Tap ARC in the header to review the connection before starting.';
}

function closeDevicePage() {
  const back = state.deviceReturnNav;
  state.deviceReturnNav = null;
  if (back) {
    state.nav = back.nav ?? (state.actor === 'member' ? 'people' : 'welcome');
    if (back.tab != null) state.tab = back.tab;
    state.stationSignIn = back.stationSignIn;
    state.staffSignIn = back.staffSignIn;
  } else if (state.actor === 'member') {
    state.nav = 'people';
  } else {
    state.nav = 'welcome';
  }
  state.overlay = null;
  render();
  window.scrollTo(0, 0);
}

function deviceCalibrationHref() {
  return new URL('../prototype/device-calibration.html', document.baseURI).href;
}

function devicePageBody() {
  const ready = state.deviceReady;
  const lastCalib = ready ? 'Last calibrated today' : 'Run calibration after the unit is ready';
  const linkLabel = ready ? 'Connected' : 'Not connected';
  return `<div class="device-page-body">
        <div class="device-page-stack">
          <section class="device-page-card" aria-labelledby="device-connection-title">
            <h2 id="device-connection-title">Connection</h2>
            ${ready ? '' : `<p class="device-page-card-lead">This iPad is not linked to a ready unit</p>`}
            <dl class="device-page-meta${ready ? '' : ' device-page-meta--after-lead'}">
              <div class="device-page-meta-item">
                <dt>Link</dt>
                <dd class="device-page-meta-value ${ready ? '' : 'device-page-meta-value--warn'}"><span class="status-dot ${ready ? '' : 'offline'}" aria-hidden="true"></span>${linkLabel}</dd>
              </div>
              <div class="device-page-meta-item">
                <dt>Firmware</dt>
                <dd class="device-page-meta-value tabular">2.4.1</dd>
              </div>
              <div class="device-page-meta-item">
                <dt>Serial</dt>
                <dd class="device-page-meta-value tabular">KM-20481</dd>
              </div>
            </dl>
            ${ready ? '' : '<p class="directory-footnote device-page-card-note">Sessions that need force or movement data stay blocked while the device is unavailable.</p>'}
          </section>
          <section class="device-page-card" aria-labelledby="device-calibration-title">
            <h2 id="device-calibration-title">Calibration</h2>
            <p class="device-page-card-lead">${lastCalib}</p>
            <p class="directory-footnote device-page-card-note">Tare and weight calibration connect to the unit over Bluetooth from this iPad.</p>
            <a class="button primary small-button device-page-calibration" href="${deviceCalibrationHref()}" target="_blank" rel="noopener noreferrer">Check calibration</a>
          </section>
          <section class="device-page-card" aria-labelledby="device-help-title">
            <h2 id="device-help-title">Help</h2>
            <ul class="device-page-help-list">
              <li>Power-cycle the Kinmetrix unit, then reopen this page.</li>
              <li>Confirm the iPad and unit are on the same clinic network.</li>
              <li>Re-run calibration if force readings drift after transport.</li>
            </ul>
            <p class="directory-footnote device-page-card-note">Contact Kinmetrix support if the unit stays unavailable after these steps.</p>
          </section>
        </div>
        <aside class="device-unit-card" aria-label="Paired unit">
          <img src="assets/renders/isokinetic-station-v1.png?v=labeled-1" width="585" height="1024" alt="Kinmetrix unit. 1 Arc. 2 Sensor pad. 3 Manual buttons. 4 Seat adjuster. 5 On/off switch. 6 Calibration kit, inside behind the seat leg. 7 iPad. 8 Emergency button." decoding="async">
        </aside>
      </div>`;
}

function devicePage() {
  const back = typeof backNavButton === 'function' ? backNavButton('Back', 'device-close') : '';
  return `<main class="device-workspace templates-hub staff-single-pane" aria-label="Device">
    <div class="settings-hub-pane device-page-pane">
      <header class="settings-pane-head">
        <div class="settings-pane-head-row">
          ${back}
          <div class="settings-pane-head-text">
            <h1>Device</h1>
            <p class="settings-pane-desc">Status for the Kinmetrix unit paired with this shared iPad. Review connection, calibration, and troubleshooting before sessions.</p>
          </div>
        </div>
      </header>
      ${devicePageBody()}
    </div>
  </main>`;
}

const deviceActions = {
  'nav-device': () => visitDevice(),
  'device-close': () => closeDevicePage()
};