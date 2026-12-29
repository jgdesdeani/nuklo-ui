<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/home-dark.webp">
<img alt="Nuklo UI: interface details, already finished. React components for SaaS products." src="./.github/assets/home-light.webp" width="100%">
</picture>
</p>

<h1 align="center">Nuklo UI</h1>

<p align="center">React components for SaaS products. You install the source, so the code is yours.</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-111111?style=flat-square"></a>
  <a href="https://github.com/jgdesdeani/nuklo-ui/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/jgdesdeani/nuklo-ui/ci.yml?branch=main&style=flat-square&label=CI"></a>
  <a href="#components"><img alt="42 components" src="https://img.shields.io/badge/components-42-0f62e6?style=flat-square"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-111111?style=flat-square">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-111111?style=flat-square">
</p>

<p align="center">
  <a href="#install"><b>Install</b></a>
  &nbsp;&nbsp;
  <a href="#components"><b>Components</b></a>
  &nbsp;&nbsp;
  <a href="#theming"><b>Theming</b></a>
  &nbsp;&nbsp;
  <a href="#ai-tools"><b>AI tools</b></a>
  &nbsp;&nbsp;
  <a href="./CHANGELOG.md"><b>Changelog</b></a>
</p>

- **42 free components** for the screens a SaaS product needs: billing, usage limits, tables, forms, dialogs and navigation
- **One design system.** Every component reads the same color, radius and type tokens, in light and dark mode
- **Keyboard and screen readers.** Native elements or Radix UI underneath, with visible focus everywhere
- **Motion that explains a change**, and a still version for people who ask for less motion
- **Documented.** Each component says when to use it, when not to, and how it behaves

## Showcase

<table>
<tr>
<td width="50%" valign="top">
<a href="./src/registry/free/organisms/metric-card"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/metric-card-dark.webp">
<img alt="Metric card: A number, its change and an area chart you can read by pointer or keyboard." src="./.github/assets/metric-card-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/organisms/metric-card"><b>Metric card</b></a><br>
<sub>A number, its change and an area chart you can read by pointer or keyboard.</sub>
</td>
<td width="50%" valign="top">
<a href="./src/registry/free/molecules/usage-meter"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/usage-meter-dark.webp">
<img alt="Usage meter: How much of a plan's allowance is used, with a warning before the limit." src="./.github/assets/usage-meter-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/molecules/usage-meter"><b>Usage meter</b></a><br>
<sub>How much of a plan's allowance is used, with a warning before the limit.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./src/registry/free/molecules/command-palette"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/command-palette-dark.webp">
<img alt="Command palette: Search and run anything from the keyboard with Ctrl K." src="./.github/assets/command-palette-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/molecules/command-palette"><b>Command palette</b></a><br>
<sub>Search and run anything from the keyboard with Ctrl K.</sub>
</td>
<td width="50%" valign="top">
<a href="./src/registry/free/molecules/date-picker"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/date-picker-dark.webp">
<img alt="Date picker: Date field that opens a calendar, in any language." src="./.github/assets/date-picker-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/molecules/date-picker"><b>Date picker</b></a><br>
<sub>Date field that opens a calendar, in any language.</sub>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./src/registry/free/organisms/data-table"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/data-table-dark.webp">
<img alt="Data table: Sortable rows with selection and actions for many rows at once." src="./.github/assets/data-table-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/organisms/data-table"><b>Data table</b></a><br>
<sub>Sortable rows with selection and actions for many rows at once.</sub>
</td>
</tr>
<tr>
<td colspan="2" valign="top">
<a href="./src/registry/free/organisms/plan-picker"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/plan-picker-dark.webp">
<img alt="Plan picker: Subscription plans with monthly and yearly prices in any currency." src="./.github/assets/plan-picker-light.webp" width="100%">
</picture></a>
<br><a href="./src/registry/free/organisms/plan-picker"><b>Plan picker</b></a><br>
<sub>Subscription plans with monthly and yearly prices in any currency.</sub>
</td>
</tr>
</table>

## Install

You need a React 19 project with Tailwind CSS 4 and [shadcn](https://ui.shadcn.com/docs/installation) set up. Then add a component:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/jgdesdeani/nuklo-ui/main/public/r/button.json
```

To install by name, add the registry to your `components.json`:

```json
{
  "registries": {
    "@nuklo": "https://raw.githubusercontent.com/jgdesdeani/nuklo-ui/main/public/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @nuklo/button @nuklo/metric-card
```

The files go to `components/nuklo`. Other components, npm packages and tokens that a component needs come with it.

> [!IMPORTANT]
> The components use [Radix UI](https://www.radix-ui.com), so choose a Radix style such as `new-york` in `components.json`.

## Usage

```tsx
import { Badge } from "@/components/nuklo/badge";
import { UsageMeter } from "@/components/nuklo/usage-meter";

export function PlanUsage() {
  return (
    <section className="grid max-w-sm gap-6">
      <Badge variant="success">Active</Badge>
      <UsageMeter label="Seats" used={6} limit={10} />
    </section>
  );
}
```

## Theming

Components use the standard shadcn tokens (`background`, `foreground`, `primary`, `border`, `radius`), so they take the look of your theme. The CLI adds the few extra tokens a component needs, such as `success` or `core`.

For the look in the pictures, copy the values from [`src/styles/tokens.css`](./src/styles/tokens.css).

## Components

### SaaS

| Component | What it does |
| --- | --- |
| [Metric card](./src/registry/free/organisms/metric-card) | A number, its change and an area chart you can read by pointer or keyboard. |
| [Plan picker](./src/registry/free/organisms/plan-picker) | Subscription plans with monthly and yearly prices in any currency. |
| [Usage meter](./src/registry/free/molecules/usage-meter) | How much of a plan's allowance is used, with a warning before the limit. |

### Actions

| Component | What it does |
| --- | --- |
| [Button](./src/registry/free/atoms/button) | Action button with six variants and an animated loading state that keeps its width. |
| [Command palette](./src/registry/free/molecules/command-palette) | Search and run anything from the keyboard with Ctrl K. |
| [Dropdown menu](./src/registry/free/atoms/dropdown-menu) | List of actions with icons, shortcuts and a destructive style. |
| [Search bar](./src/registry/free/molecules/search-bar) | Search field with its button inside and a loading state. |

### Forms

| Component | What it does |
| --- | --- |
| [Calendar](./src/registry/free/atoms/calendar) | Pick a day with the pointer or the arrow keys, in any language. |
| [Checkbox](./src/registry/free/atoms/checkbox) | Native checkbox with an animated mark. |
| [Combobox](./src/registry/free/molecules/combobox) | Select with search, for long lists of people, projects or countries. |
| [Date picker](./src/registry/free/molecules/date-picker) | Date field that opens a calendar, in any language. |
| [File dropzone](./src/registry/free/atoms/file-dropzone) | Drop or browse for files, with checks for type and size. |
| [Form field](./src/registry/free/atoms/form-field) | Label, hint and error for any control, wired for screen readers. |
| [Input](./src/registry/free/atoms/input) | Text field with focus, error and disabled states. |
| [OTP input](./src/registry/free/atoms/otp-input) | Verification code boxes that accept paste and autofill. |
| [Radio cards](./src/registry/free/molecules/radio-cards) | Selectable cards for shipping methods, plans and other single choices. |
| [Radio group](./src/registry/free/atoms/radio-group) | One choice from a short list, with a hint for each option. |
| [Radio indicator](./src/registry/free/atoms/radio-indicator) | Animated radio dot for building custom selectable controls. |
| [Select](./src/registry/free/atoms/select) | One choice from a menu, with typing to find an option. |
| [Slider](./src/registry/free/atoms/slider) | Range input with a filled track and a large, easy to grab handle. |
| [Switch](./src/registry/free/atoms/switch) | On and off control built on a native checkbox, so it submits with forms. |
| [Textarea](./src/registry/free/atoms/textarea) | Longer text in a field that grows as you write. |

### Windows and panels

| Component | What it does |
| --- | --- |
| [Dialog](./src/registry/free/atoms/dialog) | Focused window for a decision or a short form. |
| [Drawer](./src/registry/free/atoms/drawer) | Side panel for details and longer forms, with a fixed footer. |
| [Popover](./src/registry/free/atoms/popover) | Small panel anchored to the element that opens it. |
| [Tooltip](./src/registry/free/atoms/tooltip) | Short hint shown on hover and keyboard focus. |

### Navigation

| Component | What it does |
| --- | --- |
| [Accordion](./src/registry/free/atoms/accordion) | Questions and details that open one at a time. |
| [Breadcrumb](./src/registry/free/atoms/breadcrumb) | Path from the top level to the current page. Works with any router. |
| [Pagination](./src/registry/free/atoms/pagination) | Moves through pages without the buttons shifting. |
| [Segmented control](./src/registry/free/atoms/segmented-control) | Two to five options in a row, with a marker that slides to the choice. |
| [Stepper](./src/registry/free/atoms/stepper) | Where someone is in a process and what comes next. |
| [Tabs](./src/registry/free/atoms/tabs) | Switches between related views with a sliding marker. |

### Feedback

| Component | What it does |
| --- | --- |
| [Alert](./src/registry/free/atoms/alert) | Message that stays in the page, in five tones, with room for a fix. |
| [Empty state](./src/registry/free/atoms/empty-state) | What to show, and what to do next, when there is nothing yet. |
| [Progress](./src/registry/free/atoms/progress) | How much of a known task is done. |
| [Progress ring](./src/registry/free/atoms/progress-ring) | Circular progress with room for a number inside. |
| [Skeleton](./src/registry/free/atoms/skeleton) | Placeholder that holds the layout while content loads. |
| [Toast](./src/registry/free/atoms/toast) | Short confirmations that stack, pause on hover and can offer an undo. |

### Data

| Component | What it does |
| --- | --- |
| [Activity grid](./src/registry/free/atoms/activity-grid) | Daily counts as a grid, darker on busier days. |
| [Avatar](./src/registry/free/atoms/avatar) | Initials for a person, with an optional photo on top. |
| [Badge](./src/registry/free/atoms/badge) | Small label with neutral, accent, success, warning and destructive states. |
| [Data table](./src/registry/free/organisms/data-table) | Sortable rows with selection and actions for many rows at once. |

## AI tools

- [`llms.txt`](./public/llms.txt) lists every component with its install address.
- Each component has notes for coding agents in its `.docs.ts` file. The site shows them with a button to copy them.

## Run the site

You need Node.js 22 or later.

```bash
git clone https://github.com/jgdesdeani/nuklo-ui.git
cd nuklo-ui
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) for live previews and the full documentation of each component.

## Repository layout

| Folder | What is inside |
| --- | --- |
| [`src/registry/free`](./src/registry/free) | The components, by level: atoms, molecules and organisms |
| [`src/core`](./src/core) | Rules of the library, without React or Next.js |
| [`src/adapters`](./src/adapters) | File reading and the API reference |
| [`src/app`](./src/app) | The site |
| [`public/r`](./public/r) | What the CLI downloads. Generated with `npm run registry:build` |

## Nuklo Pro

Paid components are planned. They are not in this repository, and nothing here depends on them.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) first. To report a security problem, follow [SECURITY.md](./SECURITY.md).

## License

[MIT](./LICENSE). You can use the components in personal and commercial products.
