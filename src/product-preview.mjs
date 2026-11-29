// Portfolio-only, non-interactive UI study using fictional data. Not an application screenshot.
// Based on X-hunt's product design contract and existing public interface renders.
export function xhuntProductPreview(icon) {
  const mark = '<img src="/img/clients/x-hunt.svg" alt="" width="20" height="20">';
  const tag = (s) => '<span class="xp-tag">'+s+'</span>';
  return `<section class="section xhunt-preview" aria-labelledby="xhunt-preview-heading">
    <div class="section-head"><div><p class="small">Product experience</p><h2 id="xhunt-preview-heading" class="section-title">From discovery to contribution.</h2></div><p>Core workflows: find a cause, join a workspace, and manage how your contribution is shared.</p></div>
    <figure class="xp-figure">
      <div class="xp-shell">
        <aside class="xp-sidebar"><div class="xp-brand">${mark}<strong>X-hunt</strong></div><div class="xp-nav">
          <span class="xp-current">${icon('compass',18)} Discover</span><span>${icon('target',18)} Opportunities</span><span>${icon('users',18)} Communities</span><span>${icon('layers',18)} Workspaces</span><span>${icon('user-round',18)} My profile</span>
        </div><div class="xp-foot">Illustrative member workspace</div></aside>
        <div class="xp-main"><div class="xp-top"><span>Explore your community</span><span class="xp-avatar">JD</span></div><div class="xp-intro"><p>Discover</p><h3>Make your skills count.</h3><div class="xp-search">${icon('search',18)} <span>Find opportunities, skills or causes</span></div></div>
        <div class="xp-grid"><div class="xp-panel"><div class="xp-label">Opportunity discovery</div><h4>Community research project</h4><p>Help a local community understand the needs of its members.</p><div class="xp-tags">${tag('Research')}${tag('Community')}${tag('Flexible')}</div><div class="xp-rule"></div><div class="xp-label">Contribution preferences</div><p>Choose what you can offer and how much time you have.</p><span class="xp-action">View opportunity ${icon('arrow-up-right',16)}</span></div>
        <div class="xp-panel"><div class="xp-label">Shared workspace</div><h4>Project brief</h4><p>Define the purpose, tasks and next steps together.</p><div class="xp-task">${icon('circle-check',16)} Agree the scope</div><div class="xp-task">${icon('circle-check',16)} Prepare research questions</div><div class="xp-task">${icon('target',16)} Review next action</div></div>
        <div class="xp-panel xp-wide"><div class="xp-label">Privacy and contribution</div><h4>You control what you share.</h4><div class="xp-sharing"><span>${icon('user-round',18)} Profile visibility</span><strong>My communities</strong></div><div class="xp-sharing"><span>${icon('layers',18)} Skills and interests</span><strong>Choose fields</strong></div><div class="xp-sharing"><span>${icon('users',18)} Introductions</span><strong>Mutual consent</strong></div></div></div>
        </div>
      </div>
      <figcaption>Portfolio UI reconstruction based on the X-hunt design contract, using fictional content. This composition is not a screenshot of the live application; the preceding gallery contains renders of existing product components.</figcaption>
    </figure>
  </section>`;
}
