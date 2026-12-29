import type { ComponentDocs } from "@/core/domain/component-docs";
import { accordionDocs } from "./free/atoms/accordion/accordion.docs";
import { activityGridDocs } from "./free/atoms/activity-grid/activity-grid.docs";
import { alertDocs } from "./free/atoms/alert/alert.docs";
import { avatarDocs } from "./free/atoms/avatar/avatar.docs";
import { badgeDocs } from "./free/atoms/badge/badge.docs";
import { breadcrumbDocs } from "./free/atoms/breadcrumb/breadcrumb.docs";
import { buttonDocs } from "./free/atoms/button/button.docs";
import { calendarDocs } from "./free/atoms/calendar/calendar.docs";
import { checkboxDocs } from "./free/atoms/checkbox/checkbox.docs";
import { comboboxDocs } from "./free/molecules/combobox/combobox.docs";
import { commandPaletteDocs } from "./free/molecules/command-palette/command-palette.docs";
import { dataTableDocs } from "./free/organisms/data-table/data-table.docs";
import { datePickerDocs } from "./free/molecules/date-picker/date-picker.docs";
import { dialogDocs } from "./free/atoms/dialog/dialog.docs";
import { drawerDocs } from "./free/atoms/drawer/drawer.docs";
import { dropdownMenuDocs } from "./free/atoms/dropdown-menu/dropdown-menu.docs";
import { emptyStateDocs } from "./free/atoms/empty-state/empty-state.docs";
import { fileDropzoneDocs } from "./free/atoms/file-dropzone/file-dropzone.docs";
import { formFieldDocs } from "./free/atoms/form-field/form-field.docs";
import { inputDocs } from "./free/atoms/input/input.docs";
import { metricCardDocs } from "./free/organisms/metric-card/metric-card.docs";
import { otpInputDocs } from "./free/atoms/otp-input/otp-input.docs";
import { paginationDocs } from "./free/atoms/pagination/pagination.docs";
import { planPickerDocs } from "./free/organisms/plan-picker/plan-picker.docs";
import { popoverDocs } from "./free/atoms/popover/popover.docs";
import { progressDocs } from "./free/atoms/progress/progress.docs";
import { progressRingDocs } from "./free/atoms/progress-ring/progress-ring.docs";
import { radioCardsDocs } from "./free/molecules/radio-cards/radio-cards.docs";
import { radioGroupDocs } from "./free/atoms/radio-group/radio-group.docs";
import { radioIndicatorDocs } from "./free/atoms/radio-indicator/radio-indicator.docs";
import { searchBarDocs } from "./free/molecules/search-bar/search-bar.docs";
import { segmentedControlDocs } from "./free/atoms/segmented-control/segmented-control.docs";
import { selectDocs } from "./free/atoms/select/select.docs";
import { skeletonDocs } from "./free/atoms/skeleton/skeleton.docs";
import { sliderDocs } from "./free/atoms/slider/slider.docs";
import { stepperDocs } from "./free/atoms/stepper/stepper.docs";
import { switchDocs } from "./free/atoms/switch/switch.docs";
import { tabsDocs } from "./free/atoms/tabs/tabs.docs";
import { textareaDocs } from "./free/atoms/textarea/textarea.docs";
import { toastDocs } from "./free/atoms/toast/toast.docs";
import { tooltipDocs } from "./free/atoms/tooltip/tooltip.docs";
import { usageMeterDocs } from "./free/molecules/usage-meter/usage-meter.docs";

/** Documentation of the free components, by name. */
export const componentDocs: Readonly<Record<string, ComponentDocs>> = {
  accordion: accordionDocs,
  "activity-grid": activityGridDocs,
  alert: alertDocs,
  avatar: avatarDocs,
  badge: badgeDocs,
  breadcrumb: breadcrumbDocs,
  button: buttonDocs,
  calendar: calendarDocs,
  checkbox: checkboxDocs,
  combobox: comboboxDocs,
  "command-palette": commandPaletteDocs,
  "data-table": dataTableDocs,
  "date-picker": datePickerDocs,
  dialog: dialogDocs,
  drawer: drawerDocs,
  "dropdown-menu": dropdownMenuDocs,
  "empty-state": emptyStateDocs,
  "file-dropzone": fileDropzoneDocs,
  "form-field": formFieldDocs,
  input: inputDocs,
  "metric-card": metricCardDocs,
  "otp-input": otpInputDocs,
  pagination: paginationDocs,
  "plan-picker": planPickerDocs,
  popover: popoverDocs,
  progress: progressDocs,
  "progress-ring": progressRingDocs,
  "radio-cards": radioCardsDocs,
  "radio-group": radioGroupDocs,
  "radio-indicator": radioIndicatorDocs,
  "search-bar": searchBarDocs,
  "segmented-control": segmentedControlDocs,
  select: selectDocs,
  skeleton: skeletonDocs,
  slider: sliderDocs,
  stepper: stepperDocs,
  switch: switchDocs,
  tabs: tabsDocs,
  textarea: textareaDocs,
  toast: toastDocs,
  tooltip: tooltipDocs,
  "usage-meter": usageMeterDocs,
};

/** Descriptions for props that mean the same in every component. */
export const sharedProps: Readonly<Record<string, string>> = {
  ref: "Gives you the element in the page.",
  id: "Unique id.",
  value: "Current value, when you control it.",
  defaultValue: "Value at first, when you do not control it.",
  onValueChange: "Runs with the new value.",
  open: "Whether it is open, when you control it.",
  onOpenChange: "Runs when it opens or closes.",
  closeLabel: "Accessible name of the close button.",
  placeholder: "Text shown while nothing is chosen.",
  emptyMessage: "Text shown when a search finds nothing.",
  locale: "Language for dates and numbers, such as `es-DO`.",
  name: "Sends the value with the form around it.",
  required: "The form cannot be sent without a value.",
  disabled: "Shows it but does not let people use it.",
  label: "Text of the option.",
  description: "Second line that explains it.",
  icon: "Icon before the text.",
  variant: "Look.",
  size: "Size.",
  tone: "Color.",
};
