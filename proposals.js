const proposals = {
  1: {
    title: "Proposal 1",
    href: "proposal-1.html",
    description: "A baseline using the rounded duration scale and the proposed Salesforce easing curves.",
    durations: [100, 150, 250, 400],
    curves: ["cubic-bezier(0, 0.3, 0.15, 1)", "cubic-bezier(0.3, 0, 1, 0.3)", "cubic-bezier(0.3, 0, 0.15, 1)"],
    note: "The baseline applies the new guidelines without component timing exceptions."
  },
  2: {
    title: "Proposal 2",
    href: "proposal-2.html",
    description: "The rounded duration scale and Salesforce curves, with revised offsets and backdrop sequencing.",
    durations: [100, 150, 250, 400],
    curves: ["cubic-bezier(0, 0.3, 0.15, 1)", "cubic-bezier(0.3, 0, 1, 0.3)", "cubic-bezier(0.3, 0, 0.15, 1)"],
    note: "The banner is visible on load; dialogs, panels and sheets enter after their backdrop."
  },
  3: {
    title: "Using DESY values",
    href: "using-desy-values.html",
    description: "The Proposal 2 events and offsets with the Density reference durations and easing curves.",
    durations: [88, 133, 200, 300],
    curves: ["cubic-bezier(0, 0, 0.2, 1)", "cubic-bezier(0.4, 0.15, 1, 1)", "cubic-bezier(0.4, 0.15, 0.2, 1)"],
    note: "The proposed paired exits are shorter than entrances. These simulations do not verify the motion of shipped v12 components."
  },
  4: {
    title: "Using Atlassian easing",
    href: "using-atlassian-easing.html",
    description: "The Proposal 2 durations and events, using the Atlassian curves.",
    durations: [100, 150, 250, 400],
    curves: ["cubic-bezier(0.4, 1, 0.6, 1)", "cubic-bezier(0.6, 0, 0.8, 0.6)", "cubic-bezier(0.4, 0, 0, 1)"],
    note: "Compare this proposal with Proposal 2 to isolate the effect of easing."
  }
};

const number = Number(document.body.dataset.proposal);
const proposal = proposals[number];
if (!proposal) throw new Error("Unknown motion proposal.");
const revised = number !== 1;
document.body.dataset.motion = revised ? "proposal-2" : "proposal-1";

const [action, short, medium, long] = proposal.durations;
const [easeOut, easeIn, easeInOut] = proposal.curves;
const selected = action;
const popoverIn = medium;
const popoverOut = short;
const root = document.documentElement.style;
for (const [name, value] of Object.entries({
  action: `${action}ms`, short: `${short}ms`, "short-exit": `${action}ms`,
  medium: `${medium}ms`, "medium-exit": `${short}ms`, long: `${long}ms`,
  "long-exit": `${medium}ms`, selected: `${selected}ms`,
  "popover-in": `${popoverIn}ms`, "popover-out": `${popoverOut}ms`,
  "ease-out": easeOut, "ease-in": easeIn, inout: easeInOut
})) root.setProperty(`--${name}`, value);

const motionDescriptions = {
  "Button styles": `Large · hover · --action · --inout; disclosure menu · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Toggle and switch": "Hover / selected · --action · --inout",
  "Segmented control": "Hover · --action; selected · --selected; --inout",
  "Dropdown": `Hover · --action · --inout; menu · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Inputs": "Large · hover / active · --action · --inout",
  "Datepicker": `Large · hover / active · --action · --inout; calendar · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Timepicker": `Large · hover / active · --action · --inout; picker · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Input number": "Large · hover / active · --action · --inout",
  "Range slider": "Hover · --action · --inout",
  "Radio and checkbox": "Hover / checked · --action · --inout",
  "Table row": "Hover · --action; selected · --selected; --inout",
  "Tree item": "Large · hover · --action; expand / collapse · --short / --short-exit · --inout",
  "Breadcrumb and menu": `Hover · --action · --inout; menu · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Stepper": "Hover · --action; selected · --selected; --inout",
  "Navigation bar": "Item hover / selected · --action; expand / collapse · --medium / --medium-exit; toggle · --short / --short-exit; --inout",
  "Banner": revised ? "Visible on load; exit · --medium-exit · --ease-in; no offset" : "Enter / exit · --medium / --medium-exit · --ease-out / --ease-in; no offset",
  "Message": `Enter / exit · --medium / --medium-exit · --ease-out / --ease-in · ${revised ? "no offset" : "--offset-medium"}`,
  "Toast": `Enter / exit · --medium / --medium-exit · --ease-out / --ease-in · ${revised ? "--offset-medium from below on enter; no exit offset" : "--offset-medium"}`,
  "Modal and backdrop": `Modal · --medium / --medium-exit · --ease-out / --ease-in · ${revised ? "no offset; delay after backdrop · --action" : "--offset-large"}; backdrop · --long / --long-exit · --ease-out / --ease-in`,
  "Tooltip": `Hover or focus · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-short"}`,
  "Panel": `Expand / collapse · --medium / --medium-exit · --inout · side slide${revised ? "; delay after backdrop · --action" : ""}; backdrop · --long / --long-exit · --ease-out / --ease-in`,
  "Popover": `Enter / exit · --popover-in / --popover-out · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Bottom sheet and backdrop": `Sheet · --medium / --medium-exit · --ease-out / --ease-in · --offset-large${revised ? "; delay after backdrop · --action" : ""}; backdrop · --long / --long-exit · --ease-out / --ease-in`,
  "Accordion": "Hover · --action; body · --medium / --medium-exit; icon · --short / --short-exit; --inout",
  "List item": "Hover / selected · --action · --inout",
  "Tag": `Large · hover / selected · --action · --inout; disclosure menu · --short / --short-exit · --ease-out / --ease-in · ${revised ? "--offset-short on enter; no exit offset" : "--offset-medium"}`,
  "Tabs": "Hover · --action; indicator · --short; --inout",
  "Chat": "Attach card and suggestions hover · --action · --inout; scroll is native and provisional",
  "Skeleton": "Loop · --skeleton-loop · --inout · translate X",
  "Progress bar": "Loop · --progress-loop · --inout",
  "Progress circle": "Loop · --spinner-loop · --inout · rotate"
};
const card = (title, content, extra = "") => `
  <article class="card"><div class="card-head"><h3>${title}</h3><p>${motionDescriptions[title]}</p></div>
  <div class="demo ${extra}">${content}</div></article>`;
const section = (id, title, description, content) => `
  <section class="category" id="${id}"><div class="section-head"><h2>${title}</h2><p>${description}</p></div><div class="grid">${content}</div></section>`;
const demoToggle = (id, label, content, type = "medium", extra = "") => {
  const initiallyVisible = revised && id === "banner";
  return `<button class="btn" data-surface-trigger="${id}" aria-expanded="${initiallyVisible}" aria-controls="${id}">${label}</button>
  <div class="sample-stage"><div id="${id}" class="surface ${type} ${extra}${initiallyVisible ? " show" : ""}">${content}</div></div>`;
};
const notificationCopy = (label, positive = false) => `<span class="notice-icon" aria-hidden="true">${positive ? "✓" : "i"}</span><div><strong>${label}</strong><p>A preview of the component's motion.</p></div><button class="dismiss" data-dismiss aria-label="Dismiss ${label}">×</button>`;
const overlayCopy = (label) => `<div class="popover-heading"><strong>${label}</strong><button class="dismiss" data-dismiss aria-label="Close ${label}">×</button></div><div class="popover-body">A preview of the component's motion.</div><div class="popover-footer"><button class="btn primary" data-dismiss>Done</button></div>`;
const treeItems = ["Motion", "Color", "Typography", "Spacing", "Elevation", "Icons"];
const listItems = ["Overview", "Guidelines", "Examples", "Components", "Patterns", "Resources"];
const treeMarkup = treeItems.map((label, index) => `<div class="tree-entry"><button class="tree-button" data-disclosure="tree-${index}" aria-expanded="false" aria-controls="tree-${index}"><span class="disclosure-icon" aria-hidden="true">›</span>${label}</button><div class="reveal short-reveal closed" id="tree-${index}" inert><div><div class="tree-children"><button class="list-button">${label} overview</button><button class="list-button">${label} guidelines</button></div></div></div></div>`).join("");
const navMarkup = listItems.map((label, index) => `<button class="nav-item" aria-label="${label}" aria-pressed="${index === 0}"><span class="nav-icon" aria-hidden="true"></span><span class="nav-label">${label}</span></button>`).join("");
const accordionItems = [
  ["Motion principles", "Motion helps users understand changes and relationships."],
  ["Duration", "Duration communicates the scale of a change."],
  ["Easing", "Easing gives changes a clear beginning and end."]
].map(([label, content], index) => `<div class="accordion-item"><button class="accordion-trigger" data-disclosure="accordion-${index}" aria-expanded="false" aria-controls="accordion-${index}"><span class="disclosure-icon" aria-hidden="true">›</span><span>${label}</span></button><div class="reveal closed" id="accordion-${index}" inert><div><div class="reveal-inner">${content}</div></div></div></div>`).join("");
const easingExamples = [
  ["Ease-out · --ease-out", easeOut, "For elements entering the stage."],
  ["Ease-in · --ease-in", easeIn, "For elements exiting the stage."],
  ["Ease-in-out · --inout", easeInOut, "For state changes and expansion."]
].map(([label, curve, description]) => {
  const [x1, y1, x2, y2] = curve.match(/-?\d*\.?\d+/g).map(Number);
  return `<article class="easing-card"><h3>${label}</h3><p>${description}</p>
    <svg class="easing-graph" viewBox="-8 -8 116 116" aria-hidden="true">
      <path class="graph-frame" d="M 0 0 H 100 V 100 H 0 Z" />
      <path class="graph-guide" d="M 0 100 L ${x1 * 100} ${100 - y1 * 100} M 100 0 L ${x2 * 100} ${100 - y2 * 100}" />
      <path class="graph-curve" d="M 0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0" />
      <circle class="graph-point" cx="${x1 * 100}" cy="${100 - y1 * 100}" r="2" /><circle class="graph-point" cx="${x2 * 100}" cy="${100 - y2 * 100}" r="2" />
    </svg><code>${curve}</code></article>`;
}).join("");

document.querySelector("#app").innerHTML = `
  <header class="topbar"><div class="topbar-inner"><div class="mark" aria-hidden="true">D</div><div><small>Density · Design exploration</small><strong>Motion foundations</strong></div></div></header>
  <nav class="proposal-nav" aria-label="Motion proposals"><div class="proposal-nav-inner">${Object.entries(proposals).map(([n, item]) => `<a href="${item.href}" ${Number(n) === number ? 'aria-current="page"' : ""}>${item.title}</a>`).join("")}</div></nav>
  <div class="layout">
    <aside class="section-nav" aria-label="On this page"><p>On this page</p>${["overview", ...(number === 2 ? ["changes"] : []), "duration", "easing", "offset", "actions", "forms", "data", "menus", "messages", "overlays", "content", "loading"].map(id => `<a href="#${id}">${id[0].toUpperCase() + id.slice(1)}</a>`).join("")}</aside>
    <main>
      <div id="overview"><div class="eyebrow">Motion foundations / ${proposal.title}</div><h1>${proposal.title}</h1>
      <p class="intro">${proposal.description} Interact with each example to compare the motion in context.</p>
      <div class="callout"><strong>Comparison note</strong><p>${proposal.note}</p><p>These are standalone simulations, not the production Density components. Offsets and example placements are assumptions; see the documentation.</p></div></div>
      ${number === 2 ? `<section class="category" id="changes">
        <div class="section-head"><h2>Adjustments from Proposal 1</h2><p>Changes to the component motion guidelines.</p></div>
        <div class="card"><div class="card-head"><ul>
          <li><strong>Banner:</strong> Visible on page load without an entrance animation; the exit animation remains.</li>
          <li><strong>Modal dialogs:</strong> Enter and exit without directional movement.</li>
          <li><strong>Large offset:</strong> <code>--offset-large</code> changes from −24 px to −16 px.</li>
          <li><strong>Toast:</strong> Enters from below with <code>--offset-medium</code>; exits without an offset.</li>
          <li><strong>Message:</strong> Enters and exits without an offset.</li>
          <li><strong>Menu and popover:</strong> Enter with <code>--offset-short</code> instead of <code>--offset-medium</code>.</li>
          <li><strong>Menu, popover and tooltip:</strong> Exit without an offset. Tooltip retains <code>--offset-short</code> on entrance.</li>
          <li><strong>Backdrop sequencing:</strong> Modal dialogs, panels and bottom sheets enter after the backdrop and an <code>--action</code> delay (100 ms).</li>
        </ul></div></div>
      </section>` : ""}
      <section class="category" id="duration"><div class="section-head"><h2>Duration</h2><p>Duration defines how long a transition takes. Timed exits use the previous tier; action states use the same duration in both directions.</p></div>
        <div class="tokens">${["Xshort · --action", "Short · --short", "Medium · --medium", "Long · --long"].map((name, i) => `<div class="token"><span>${name}</span><strong>${proposal.durations[i]} ms</strong><small>Exit: ${proposal.durations[Math.max(0, i - 1)]} ms</small></div>`).join("")}</div>
        <p class="curves"><strong>Delay:</strong> 0 ms by default.${revised ? " After the backdrop, modal dialogs, panels and bottom sheets use --action." : ""} Reduced-motion system preferences are respected.</p>
      </section>
      <section class="category" id="easing"><div class="section-head"><h2>Easing</h2><p>Each curve shows progress over time, from bottom left to top right.</p></div><div class="easing-grid">${easingExamples}</div></section>
      <section class="category" id="offset"><div class="section-head"><h2>Offset</h2><p>Offset is the distance an element travels as it enters or exits.</p></div>
        <div class="offset-grid"><div class="token"><span>--offset-short</span><strong>4 px</strong></div><div class="token"><span>--offset-medium</span><strong>8 px</strong></div><div class="token"><span>--offset-large</span><strong>${revised ? 16 : 24} px</strong></div></div>
        <p class="curves">The axis and direction depend on placement. ${revised ? "Toast and bottom sheet enter from below; menus, tooltips and popovers use the short entrance offset and no exit offset." : "These examples use upward offsets for menus and popovers, and a downward offset for the bottom sheet."}</p></section>
      ${section("actions", "Actions", "Hover or select the controls.", [
        card("Button styles", `<div class="button-variants"><button class="btn primary">Primary</button><button class="btn outline">Outline</button><button class="btn ghost">Ghost</button><button class="btn ghost-muted">Ghost-muted</button><button class="btn destructive">Destructive</button><button class="btn outline-destructive">Outline-destructive</button><button class="btn ghost-destructive">Ghost-destructive</button><div class="button-disclosure" data-example-menu><button id="disclosure-button" type="button" class="btn outline" aria-haspopup="menu" aria-expanded="false" aria-controls="disclosure-menu">More actions<span class="dropdown-chevron" aria-hidden="true"></span></button><div id="disclosure-menu" class="surface short dropdown-menu" role="menu" aria-labelledby="disclosure-button" inert><button type="button" class="list-button" role="menuitem" tabindex="-1">Option one</button><button type="button" class="list-button" role="menuitem" tabindex="-1">Option two</button></div></div></div><a href="#actions">Text link</a>`),
        card("Toggle and switch", `<button class="btn toggle" aria-pressed="false">Toggle</button><label class="checkline"><span class="switch"><input type="checkbox" aria-label="Example switch"><span class="switch-track"></span></span> Switch</label>`),
        card("Segmented control", `<div class="segment selection-group" aria-label="View mode"><button aria-pressed="true">List</button><button aria-pressed="false">Grid</button><button aria-pressed="false">Map</button></div>`),
        card("Dropdown", `<div class="form-field dropdown" data-example-menu><span id="dropdown-label">Dropdown</span><button type="button" class="control dropdown-trigger" aria-labelledby="dropdown-label dropdown-value" aria-haspopup="menu" aria-expanded="false" aria-controls="dropdown-menu"><span id="dropdown-value" data-menu-value>Option one</span><span class="dropdown-chevron" aria-hidden="true"></span></button><div id="dropdown-menu" class="surface short dropdown-menu" role="menu" aria-labelledby="dropdown-label" inert><button type="button" class="list-button" role="menuitemradio" aria-checked="true" tabindex="-1">Option one</button><button type="button" class="list-button" role="menuitemradio" aria-checked="false" tabindex="-1">Option two</button></div></div>`)
      ].join(""))}
      ${section("forms", "Forms", "Hover, focus or change the form controls.", [
        card("Inputs", `<label class="form-field">Text input<input class="control" placeholder="Enter a value"></label>`),
        card("Datepicker", `<div class="form-field picker" data-picker="date"><label for="date-input">Date</label><div class="control composite-control"><input id="date-input" type="text" inputmode="numeric" placeholder="15/06/2025" autocomplete="off" aria-describedby="date-hint date-error"><button type="button" class="control-icon" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false" aria-controls="date-picker"><img src="icons/calendar.svg" alt=""></button></div><small id="date-hint">DD/MM/YYYY</small><span id="date-error" class="field-error" aria-live="polite"></span><div id="date-picker" class="surface short picker-surface calendar" role="dialog" aria-label="Choose date" inert><div class="calendar-header"><strong class="calendar-title" aria-live="polite"></strong><button type="button" class="control-icon" data-calendar-prev aria-label="Previous month">‹</button><button type="button" class="control-icon" data-calendar-next aria-label="Next month">›</button></div><div class="calendar-weekdays" aria-hidden="true"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class="calendar-days" role="group" aria-label="Days"></div><div class="picker-footer"><button type="button" class="picker-link" data-calendar-today>Show today</button></div></div></div>`),
        card("Timepicker", `<div class="form-field picker" data-picker="time"><label for="time-input">Time</label><div class="control composite-control"><input id="time-input" type="text" inputmode="numeric" placeholder="10:30" autocomplete="off" aria-describedby="time-hint time-error"><button type="button" class="control-icon" aria-label="Choose time" aria-haspopup="dialog" aria-expanded="false" aria-controls="time-picker"><img src="icons/time.svg" alt=""></button></div><small id="time-hint">HH:MM, 24-hour time</small><span id="time-error" class="field-error" aria-live="polite"></span><div id="time-picker" class="surface short picker-surface time-picker" role="dialog" aria-label="Choose time" inert><div class="time-columns"><div class="time-column" role="listbox" aria-label="Hours" tabindex="0" data-time-part="hour"></div><div class="time-column" role="listbox" aria-label="Minutes" tabindex="0" data-time-part="minute"></div></div><div class="picker-footer"><button type="button" class="picker-link" data-time-now>Now</button></div></div></div>`),
        card("Input number", `<div class="form-field"><label for="number-input">Quantity</label><div class="control composite-control number-control"><button type="button" class="control-icon" data-number-step="-1" aria-label="Decrease quantity"><img src="icons/subtract.svg" alt=""></button><input id="number-input" type="number" min="0" max="10" step="1" value="3" aria-describedby="number-hint number-error"><button type="button" class="control-icon" data-number-step="1" aria-label="Increase quantity"><img src="icons/add.svg" alt=""></button></div><small id="number-hint">0–10</small><span id="number-error" class="field-error" aria-live="polite"></span></div>`),
        card("Range slider", `<label class="form-field">Amount <input type="range" min="0" max="100" value="45"></label>`),
        card("Radio and checkbox", `<label class="checkline"><input type="radio" name="example-radio" checked> Option one</label><label class="checkline"><input type="radio" name="example-radio"> Option two</label><label class="checkline"><input type="checkbox"> Checkbox</label>`)
      ].join(""))}
      ${section("data", "Data", "Hover and select a row, or expand the tree.", [
        card("Table row", `<table class="sample-table"><thead><tr><th>Item</th><th>Status</th></tr></thead><tbody><tr tabindex="0" aria-selected="false"><td>Motion tokens</td><td>In review</td></tr><tr tabindex="0" aria-selected="false"><td>Component recipes</td><td>Draft</td></tr></tbody></table>`),
        card("Tree item", `<div class="tree-sample" aria-label="Foundation tree">${treeMarkup}</div>`, "stack")
      ].join(""))}
      ${section("menus", "Menus and navigation", "Open the menu, select a step or expand the navigation.", [
        card("Breadcrumb and menu", `<div class="breadcrumb"><a href="#overview">Foundations</a><span aria-hidden="true">›</span><strong>Motion</strong></div>${demoToggle("menu", "Open menu", listItems.map(label => `<button class="list-button" data-dismiss>${label}</button>`).join(""), "short")}`),
        card("Stepper", `<div class="stepper selection-group" aria-label="Example stepper"><button aria-pressed="true"><span>1</span>Details</button><button aria-pressed="false"><span>2</span>Review</button><button aria-pressed="false"><span>3</span>Finish</button></div>`),
        card("Navigation bar", `<nav class="navigation-example" aria-label="Example navigation"><div class="nav-content selection-group" id="nav-content">${navMarkup}</div><div class="nav-bottom"><button class="nav-item" aria-label="Settings"><span class="nav-icon" aria-hidden="true"></span><span class="nav-label">Settings</span></button><button class="nav-collapse" aria-expanded="true" aria-controls="nav-content" aria-label="Collapse navigation"><span class="nav-collapse-icon" aria-hidden="true">‹</span><span class="nav-label">Collapse</span></button></div></nav>`, "stack")
      ].join(""))}
      ${section("messages", "Messages", "Show and dismiss each message.", [
        card("Banner", demoToggle("banner", "Show banner", notificationCopy("Information banner"), "medium", "banner notice"), "stack"),
        card("Message", demoToggle("message", "Show message", notificationCopy("Inline message"), "medium", "notice message"), "stack"),
        card("Toast", demoToggle("toast", "Show toast", notificationCopy("Changes saved", true), "medium", "notice toast"), "stack")
      ].join(""))}
      ${section("overlays", "Overlays", "Open and close the examples.", [
        card("Modal and backdrop", `<button class="btn" data-dialog-open="modal">Open modal</button>`),
        card("Tooltip", `<div class="tooltip-wrapper"><button class="btn" aria-describedby="tooltip">Hover or focus</button><div class="sample-stage"><div id="tooltip" class="surface short tooltip" role="tooltip">More information about this action.</div></div></div>`),
        card("Panel", `<button class="btn" data-dialog-open="panel">Open panel</button>`),
        card("Popover", demoToggle("popover", "Open popover", overlayCopy("Popover"), "popover"), "stack"),
        card("Bottom sheet and backdrop", `<button class="btn" data-dialog-open="sheet">Open bottom sheet</button>`)
      ].join(""))}
      ${section("content", "Content", "Expand content, select tabs and explore the chat examples.", [
        card("Accordion", `<div class="accordion">${accordionItems}</div>`, "stack"),
        card("List item", `<div class="selection-group list-sample">${listItems.map((label, index) => `<button class="list-button" aria-pressed="${index === 0}">${label}</button>`).join("")}</div>`, "stack"),
        card("Tag", `<div class="tag-examples"><div><span class="variant-label">Interactive</span><button type="button" class="tag" data-tag-toggle aria-pressed="false">Motion</button></div><div><span class="variant-label">With disclosure</span><div class="tag-disclosure" data-example-menu><button id="tag-trigger" type="button" class="tag" aria-haspopup="menu" aria-expanded="false" aria-controls="tag-menu"><span data-menu-value>Motion</span><span class="dropdown-chevron" aria-hidden="true"></span></button><div id="tag-menu" class="surface short dropdown-menu tag-menu" role="menu" aria-labelledby="tag-trigger" inert><button type="button" class="list-button" role="menuitemradio" aria-checked="true" tabindex="-1">Motion</button><button type="button" class="list-button" role="menuitemradio" aria-checked="false" tabindex="-1">Color</button><button type="button" class="list-button" role="menuitemradio" aria-checked="false" tabindex="-1">Typography</button></div></div></div></div>`),
        card("Tabs", `<div class="tabs-scroll"><div class="tabs" role="tablist" aria-label="Motion example tabs"><button role="tab" aria-selected="true" tabindex="0" aria-controls="tab-panel">Overview</button><button role="tab" aria-selected="false" tabindex="-1" aria-controls="tab-panel">Guidelines</button><button role="tab" aria-selected="false" tabindex="-1" aria-controls="tab-panel">Examples</button><span class="tab-indicator" aria-hidden="true"></span></div></div><div id="tab-panel" role="tabpanel">Overview content</div>`, "stack"),
        card("Chat", `<button class="attachment-card"><span>Motion overview</span><small>PDF document</small></button><button class="suggestion">Show motion guidelines</button><button class="suggestion">Compare proposals</button><div class="chat-scroll" tabindex="0" aria-label="Example chat messages"><p>What is the motion scale?</p><p>Review the four duration tiers above.</p><p>How does the exit timing change?</p><p>Each timed exit uses the previous duration tier.</p><p>Scroll to explore the conversation.</p></div>`, "stack")
      ].join(""))}
      ${section("loading", "Loading", "Component-specific loop periods, not duration tokens.", [
        card("Skeleton", `<div class="skeleton" aria-label="Loading content"></div>`),
        card("Progress bar", `<div class="progress-track" role="progressbar" aria-label="Loading"><span></span></div>`),
        card("Progress circle", `<div class="spinner" role="status" aria-label="Loading"></div>`)
      ].join(""))}
      <footer class="footer">Motion exploration · <a href="https://density.bmwgroup.net/v12/foundations/patterns/motion">Density motion foundation</a> · <a href="https://density.bmwgroup.net/v12/components">Density components</a> · <a href="motion-proposals.md">Prototype notes</a></footer>
    </main>
  </div>
  <dialog id="modal" class="dialog" aria-labelledby="modal-title"><div class="dialog-header" id="modal-title">Modal</div><div class="dialog-body">The modal and backdrop use separate timings.</div><div class="dialog-footer"><button class="btn" data-dialog-close>Close</button></div></dialog>
  <dialog id="panel" class="dialog panel-dialog" aria-labelledby="panel-title"><div class="dialog-header"><span id="panel-title">Panel</span><button class="dismiss" data-dialog-close aria-label="Close panel">×</button></div><div class="dialog-body">The panel overlays the page and provides complementary content.</div><div class="dialog-footer"><button class="btn primary" data-dialog-close>Done</button></div></dialog>
  <dialog id="sheet" class="dialog sheet" aria-labelledby="sheet-title"><div class="dialog-header" id="sheet-title">Bottom sheet</div><div class="dialog-body">The sheet enters from below. The backdrop fades independently.</div><div class="dialog-footer"><button class="btn" data-dialog-close>Close</button></div></dialog>`;

document.querySelectorAll(".toggle").forEach(button => button.addEventListener("click", () => {
  button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
}));
document.querySelector("[data-tag-toggle]").addEventListener("click", event => {
  const button = event.currentTarget;
  button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
});
document.querySelectorAll(".selection-group").forEach(group => group.addEventListener("click", event => {
  const button = event.target.closest("button[aria-pressed]");
  if (!button || !group.contains(button)) return;
  group.querySelectorAll("button[aria-pressed]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
}));
document.querySelectorAll(".sample-table tbody tr").forEach(row => {
  const select = () => row.setAttribute("aria-selected", String(row.getAttribute("aria-selected") !== "true"));
  row.addEventListener("click", select);
  row.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); }
  });
});
document.querySelectorAll("[data-disclosure]").forEach(button => button.addEventListener("click", () => {
  const panel = document.getElementById(button.dataset.disclosure);
  const opening = button.getAttribute("aria-expanded") !== "true";
  if (opening && button.classList.contains("accordion-trigger")) {
    document.querySelectorAll(".accordion-trigger[aria-expanded='true']").forEach(other => {
      other.setAttribute("aria-expanded", "false");
      const otherPanel = document.getElementById(other.dataset.disclosure);
      otherPanel.classList.add("closed");
      otherPanel.inert = true;
    });
  }
  button.setAttribute("aria-expanded", String(opening));
  panel.classList.toggle("closed", !opening);
  panel.inert = !opening;
}));

const navToggle = document.querySelector(".nav-collapse");
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(expanded));
  navToggle.setAttribute("aria-label", expanded ? "Collapse navigation" : "Expand navigation");
  navToggle.querySelector(".nav-label").textContent = expanded ? "Collapse" : "Expand";
  navToggle.closest(".navigation-example").classList.toggle("collapsed", !expanded);
});

const range = document.querySelector('input[type="range"]');
const updateRange = () => range.style.setProperty("--range-value", `${(range.value - range.min) / (range.max - range.min) * 100}%`);
range.addEventListener("input", updateRange);
updateRange();

function animateSurface(surface, open) {
  if (surface.classList.contains("show") === open) return;
  if (revised) {
    if (open) {
      surface.style.transition = "none";
      surface.classList.remove("exiting");
      void surface.offsetWidth;
      surface.style.removeProperty("transition");
      void surface.offsetWidth;
    } else {
      surface.classList.add("exiting");
    }
  }
  surface.classList.toggle("show", open);
}

document.querySelectorAll("[data-example-menu]").forEach(container => {
  const trigger = container.querySelector('[aria-haspopup="menu"]');
  const menu = container.querySelector('[role="menu"]');
  const options = [...menu.querySelectorAll('[role="menuitem"], [role="menuitemradio"]')];
  function setMenu(open, restoreFocus = false) {
    if (restoreFocus) trigger.focus();
    trigger.setAttribute("aria-expanded", String(open));
    animateSurface(menu, open);
    menu.inert = !open;
  }
  function openMenu(option) {
    setMenu(true);
    (option || menu.querySelector('[aria-checked="true"]') || options[0]).focus();
  }
  trigger.addEventListener("click", () => {
    if (trigger.getAttribute("aria-expanded") === "true") setMenu(false);
    else openMenu();
  });
  trigger.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(event.key === "ArrowDown" ? options[0] : options[options.length - 1]);
    } else if (event.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
      event.preventDefault();
      setMenu(false);
    }
  });
  menu.addEventListener("click", event => {
    const option = event.target.closest('[role="menuitem"], [role="menuitemradio"]');
    if (!option || !menu.contains(option)) return;
    if (option.getAttribute("role") === "menuitemradio") {
      options.forEach(item => item.setAttribute("aria-checked", String(item === option)));
      container.querySelector("[data-menu-value]").textContent = option.textContent;
    }
    setMenu(false, true);
  });
  menu.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      setMenu(false, true);
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const index = options.indexOf(document.activeElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
      options[next].focus();
    }
  });
  container.addEventListener("focusout", event => {
    if (!container.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener("pointerdown", event => {
    if (!container.contains(event.target) && trigger.getAttribute("aria-expanded") === "true") setMenu(false);
  });
});

const pad = value => String(value).padStart(2, "0");
function localDate(year, month, day) {
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month, day);
  return date;
}
function parseDate(value) {
  const parts = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!parts) return null;
  const [, day, month, year] = parts.map(Number);
  const date = localDate(year, month - 1, day);
  return year > 0 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}
const formatDate = date => `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${String(date.getFullYear()).padStart(4, "0")}`;
const parseTime = value => {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  return match ? [Number(match[1]), Number(match[2])] : null;
};

document.querySelectorAll("[data-picker]").forEach(container => {
  const isDate = container.dataset.picker === "date";
  const input = container.querySelector("input");
  const trigger = container.querySelector('[aria-haspopup="dialog"]');
  const surface = container.querySelector(".picker-surface");
  const error = container.querySelector(".field-error");
  let cursor = new Date();
  let time = [0, 0];
  let updatingCalendar = false;

  function validate(showError) {
    const invalid = input.value !== "" && !(isDate ? parseDate(input.value) : parseTime(input.value));
    input.setAttribute("aria-invalid", String(invalid && showError));
    input.setCustomValidity(invalid ? (isDate ? "Enter a valid date in DD/MM/YYYY format." : "Enter a valid time in HH:MM format.") : "");
    error.textContent = invalid && showError ? input.validationMessage : "";
  }
  function setValue(value) {
    input.value = value;
    validate(false);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function setPicker(open, focusTarget) {
    trigger.setAttribute("aria-expanded", String(open));
    animateSurface(surface, open);
    surface.inert = !open;
    if (focusTarget) focusTarget.focus();
  }
  function moveMonth(amount) {
    const first = localDate(cursor.getFullYear(), cursor.getMonth() + amount, 1);
    if (first.getFullYear() < 1 || first.getFullYear() > 9999) return;
    const lastDay = localDate(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    cursor = localDate(first.getFullYear(), first.getMonth(), Math.min(cursor.getDate(), lastDay));
  }
  function renderCalendar(focusDay = false) {
    const title = surface.querySelector(".calendar-title");
    const grid = surface.querySelector(".calendar-days");
    title.textContent = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(cursor);
    const first = localDate(cursor.getFullYear(), cursor.getMonth(), 1);
    const start = (first.getDay() + 6) % 7;
    const selected = parseDate(input.value);
    updatingCalendar = true;
    grid.innerHTML = Array.from({ length: 42 }, (_, index) => {
      const date = localDate(first.getFullYear(), first.getMonth(), index - start + 1);
      const inRange = date.getFullYear() >= 1 && date.getFullYear() <= 9999;
      const active = date.toDateString() === cursor.toDateString();
      const isSelected = selected && date.toDateString() === selected.toDateString();
      const label = new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date);
      return `<button type="button" data-day="${index - start + 1}" class="calendar-day${date.getMonth() !== cursor.getMonth() ? " outside-month" : ""}" aria-label="${label}" aria-pressed="${Boolean(isSelected)}" tabindex="${active ? 0 : -1}"${inRange ? "" : " disabled"}>${date.getDate()}</button>`;
    }).join("");
    if (focusDay) grid.querySelector('[tabindex="0"]').focus();
    updatingCalendar = false;
  }
  function renderTime() {
    surface.querySelectorAll("[data-time-part]").forEach((column, part) => {
      const count = part === 0 ? 24 : 60;
      const name = part === 0 ? "hour" : "minute";
      column.innerHTML = Array.from({ length: count }, (_, value) => `<div id="time-${name}-${value}" role="option" aria-selected="${value === time[part]}" data-time-value="${value}">${pad(value)}</div>`).join("");
      column.setAttribute("aria-activedescendant", `time-${name}-${time[part]}`);
      const selected = column.querySelector('[aria-selected="true"]');
      column.scrollTop = selected.offsetTop - column.offsetTop;
    });
  }
  trigger.addEventListener("click", () => {
    if (trigger.getAttribute("aria-expanded") === "true") {
      setPicker(false);
      return;
    }
    if (isDate) {
      cursor = parseDate(input.value) || new Date();
      renderCalendar();
    } else {
      time = parseTime(input.value) || [0, 0];
      renderTime();
    }
    setPicker(true, isDate ? surface.querySelector(".calendar-day[tabindex='0']") : surface.querySelector("[data-time-part='hour']"));
    if (!isDate) renderTime();
  });
  input.addEventListener("input", () => validate(input.getAttribute("aria-invalid") === "true"));
  input.addEventListener("blur", () => validate(true));
  surface.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      setPicker(false, trigger);
    }
  });
  container.addEventListener("focusout", event => {
    if (!updatingCalendar && !container.contains(event.relatedTarget) && trigger.getAttribute("aria-expanded") === "true") setPicker(false);
  });
  document.addEventListener("pointerdown", event => {
    if (!container.contains(event.target) && trigger.getAttribute("aria-expanded") === "true") setPicker(false);
  });
  if (isDate) {
    surface.querySelector("[data-calendar-prev]").addEventListener("click", () => { moveMonth(-1); renderCalendar(); });
    surface.querySelector("[data-calendar-next]").addEventListener("click", () => { moveMonth(1); renderCalendar(); });
    surface.querySelector("[data-calendar-today]").addEventListener("click", () => { cursor = new Date(); renderCalendar(true); });
    const grid = surface.querySelector(".calendar-days");
    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-day]");
      if (!button) return;
      cursor = localDate(cursor.getFullYear(), cursor.getMonth(), Number(button.dataset.day));
      setValue(formatDate(cursor));
      setPicker(false, input);
    });
    grid.addEventListener("keydown", event => {
      if (!event.target.matches(".calendar-day")) return;
      const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -((cursor.getDay() + 6) % 7), End: 6 - ((cursor.getDay() + 6) % 7) };
      if (event.key === "PageUp" || event.key === "PageDown") {
        event.preventDefault();
        moveMonth(event.key === "PageUp" ? -1 : 1);
      } else if (Object.hasOwn(offsets, event.key)) {
        event.preventDefault();
        const next = localDate(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + offsets[event.key]);
        if (next.getFullYear() >= 1 && next.getFullYear() <= 9999) cursor = next;
      } else return;
      renderCalendar(true);
    });
  } else {
    surface.querySelectorAll("[data-time-part]").forEach((column, part) => {
      const updateTime = value => {
        time[part] = value;
        setValue(`${pad(time[0])}:${pad(time[1])}`);
        renderTime();
      };
      column.addEventListener("click", event => {
        const option = event.target.closest("[data-time-value]");
        if (option) { updateTime(Number(option.dataset.timeValue)); column.focus(); }
      });
      column.addEventListener("keydown", event => {
        if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const max = part === 0 ? 23 : 59;
        const value = event.key === "Home" ? 0 : event.key === "End" ? max : Math.max(0, Math.min(max, time[part] + (event.key === "ArrowDown" ? 1 : -1)));
        updateTime(value);
      });
    });
    surface.querySelector("[data-time-now]").addEventListener("click", () => {
      const now = new Date();
      setValue(`${pad(now.getHours())}:${pad(now.getMinutes())}`);
      setPicker(false, input);
    });
  }
});

const numberInput = document.querySelector("#number-input");
const numberField = numberInput.closest(".form-field");
const numberButtons = [...numberField.querySelectorAll("[data-number-step]")];
function updateNumber(showError = false) {
  const invalid = !numberInput.validity.valid;
  numberInput.setAttribute("aria-invalid", String(invalid && showError));
  numberField.querySelector(".field-error").textContent = invalid && showError ? "Enter a whole number from 0 to 10." : "";
  numberButtons[0].disabled = numberInput.value !== "" && Number(numberInput.value) <= Number(numberInput.min);
  numberButtons[1].disabled = numberInput.value !== "" && Number(numberInput.value) >= Number(numberInput.max);
}
numberInput.addEventListener("input", () => updateNumber(numberInput.getAttribute("aria-invalid") === "true"));
numberInput.addEventListener("blur", () => updateNumber(true));
numberButtons.forEach(button => button.addEventListener("click", () => {
  if (button.dataset.numberStep === "1") numberInput.stepUp();
  else numberInput.stepDown();
  numberInput.dispatchEvent(new Event("input", { bubbles: true }));
  numberInput.dispatchEvent(new Event("change", { bubbles: true }));
  updateNumber();
}));
updateNumber();

function setSurface(trigger, open) {
  animateSurface(document.getElementById(trigger.dataset.surfaceTrigger), open);
  trigger.setAttribute("aria-expanded", String(open));
}
document.querySelectorAll("[data-surface-trigger]").forEach(trigger => {
  trigger.addEventListener("click", () => setSurface(trigger, revised && trigger.dataset.surfaceTrigger === "banner" ? true : trigger.getAttribute("aria-expanded") !== "true"));
});
document.querySelectorAll("[data-dismiss]").forEach(button => button.addEventListener("click", () => {
  const surface = button.closest(".surface");
  const trigger = document.querySelector(`[data-surface-trigger="${surface.id}"]`);
  setSurface(trigger, false);
  trigger.focus();
}));
const tooltip = document.querySelector(".tooltip-wrapper");
const tip = document.querySelector("#tooltip");
let tooltipHover = false;
let tooltipFocus = false;
let tooltipDismissed = false;
const updateTooltip = () => {
  if (!tooltipHover && !tooltipFocus) tooltipDismissed = false;
  animateSurface(tip, !tooltipDismissed && (tooltipHover || tooltipFocus));
};
tooltip.addEventListener("mouseenter", () => { tooltipHover = true; updateTooltip(); });
tooltip.addEventListener("mouseleave", () => { tooltipHover = false; updateTooltip(); });
tooltip.addEventListener("focusin", () => { tooltipFocus = true; updateTooltip(); });
tooltip.addEventListener("focusout", () => { tooltipFocus = false; updateTooltip(); });
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (tip.classList.contains("show")) {
    tooltipDismissed = true;
    updateTooltip();
  }
  const trigger = document.querySelector('[data-surface-trigger="popover"][aria-expanded="true"]');
  if (trigger) { setSurface(trigger, false); trigger.focus(); }
});

document.querySelectorAll("[data-dialog-open]").forEach(trigger => trigger.addEventListener("click", () => {
  const dialog = document.getElementById(trigger.dataset.dialogOpen);
  clearTimeout(dialog.closeTimer);
  clearTimeout(dialog.entranceTimer);
  dialog.closePending = false;
  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!dialog.open || dialog.closePending) return;
    if (!revised) {
      dialog.classList.add("visible");
      return;
    }
    dialog.classList.add("backdrop-visible");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.entranceTimer = setTimeout(() => {
      if (dialog.open && !dialog.closePending) dialog.classList.add("visible");
    }, reduced ? 0 : long + action);
  }));
}));
document.querySelectorAll(".dialog").forEach(dialog => {
  const close = () => {
    dialog.closePending = true;
    clearTimeout(dialog.entranceTimer);
    dialog.classList.remove("visible", "backdrop-visible");
    clearTimeout(dialog.closeTimer);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.closeTimer = setTimeout(() => dialog.close(), reduced ? 0 : medium);
  };
  dialog.querySelectorAll("[data-dialog-close]").forEach(button => button.addEventListener("click", close));
  dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") { event.preventDefault(); close(); }
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) close(); });
});

const tablist = document.querySelector('[role="tablist"]');
const tabs = [...tablist.querySelectorAll('[role="tab"]')];
const indicator = tablist.querySelector(".tab-indicator");
function selectTab(tab) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  indicator.style.width = `${tab.offsetWidth}px`;
  indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  document.querySelector("#tab-panel").textContent = `${tab.textContent} content`;
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    tabs[next].scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    selectTab(tabs[next]);
  });
});
selectTab(tabs[0]);
window.addEventListener("resize", () => selectTab(tablist.querySelector('[aria-selected="true"]')));
