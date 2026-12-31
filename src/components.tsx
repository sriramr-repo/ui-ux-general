import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  InputHTMLAttributes,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

/*
  ui-ux-general components. Solid surfaces, sentence case copy,
  line icons at 16px with a 1.5 stroke, one primary action per view.
  Pair with ui.css. Class prefix: ux-
*/

export type Tone = "neutral" | "success" | "warning" | "danger" | "info";
export type BadgeTone = Tone | "accent";

/* ------------------------------------------------------------------ icons */

type IconProps = { className?: string };

function LineIcon({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function CloseIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </LineIcon>
  );
}

function ChevronDownIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="m6 9 6 6 6-6" />
    </LineIcon>
  );
}

function ChevronRightIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="m9 6 6 6-6 6" />
    </LineIcon>
  );
}

function ChevronLeftIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="m15 6-6 6 6 6" />
    </LineIcon>
  );
}

function CheckIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M20 6 9 17l-5-5" />
    </LineIcon>
  );
}

function InfoIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </LineIcon>
  );
}

function WarningIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </LineIcon>
  );
}

function DangerIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </LineIcon>
  );
}

function ToneIcon({ tone, className }: { tone: Tone; className?: string }) {
  if (tone === "success") return <CheckIcon className={className} />;
  if (tone === "warning") return <WarningIcon className={className} />;
  if (tone === "danger") return <DangerIcon className={className} />;
  return <InfoIcon className={className} />;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/* ----------------------------------------------------------------- button */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  loading?: boolean;
}

export function Button({
  variant = "secondary",
  size = "sm",
  icon,
  iconPosition = "start",
  loading = false,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  const iconNode = loading ? (
    <span className="ux-button-icon" aria-hidden="true">
      <span className="ux-spinner-ring" />
    </span>
  ) : icon ? (
    <span className="ux-button-icon" aria-hidden="true">
      {icon}
    </span>
  ) : null;

  return (
    <button
      type={type}
      className={cx(
        "ux-button",
        `ux-button--${variant}`,
        size === "md" && "ux-button--md",
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {iconPosition === "start" ? iconNode : null}
      {children}
      {iconPosition === "end" ? iconNode : null}
    </button>
  );
}

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  label: string;
  icon: ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function IconButton({
  label,
  icon,
  size = "sm",
  variant = "ghost",
  type = "button",
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(
        "ux-icon-button",
        variant !== "ghost" && `ux-icon-button--${variant}`,
        size === "md" && "ux-icon-button--md",
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
}

/* ------------------------------------------------------------------ field */

export interface FieldProps {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  hintId?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  hintId,
  errorId,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cx("ux-field", className)}>
      {label ? (
        <label className="ux-field-label" htmlFor={htmlFor}>
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <span className="ux-field-error" id={errorId} role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="ux-field-hint" id={hintId}>
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function useFieldIds(idProp: string | undefined, hint?: string, error?: string) {
  const autoId = useId().replace(/:/g, "");
  const id = idProp ?? `ux-field-${autoId}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = errorId ?? hintId;
  return { id, hintId, errorId, describedBy };
}

/* ------------------------------------------------------------------ input */

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  size?: ButtonSize;
}

export function Input({
  label,
  hint,
  error,
  size = "md",
  id: idProp,
  className,
  ...rest
}: InputProps) {
  const { id, hintId, errorId, describedBy } = useFieldIds(idProp, hint, error);
  const control = (
    <input
      id={id}
      className={cx("ux-input", size === "sm" && "ux-input--sm", className)}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      {...rest}
    />
  );
  if (!label && !hint && !error) return control;
  return (
    <Field
      label={label}
      htmlFor={id}
      hint={hint}
      error={error}
      hintId={hintId}
      errorId={errorId}
    >
      {control}
    </Field>
  );
}

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Textarea({
  label,
  hint,
  error,
  id: idProp,
  className,
  rows = 4,
  ...rest
}: TextareaProps) {
  const { id, hintId, errorId, describedBy } = useFieldIds(idProp, hint, error);
  const control = (
    <textarea
      id={id}
      rows={rows}
      className={cx("ux-textarea", className)}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      {...rest}
    />
  );
  if (!label && !hint && !error) return control;
  return (
    <Field
      label={label}
      htmlFor={id}
      hint={hint}
      error={error}
      hintId={hintId}
      errorId={errorId}
    >
      {control}
    </Field>
  );
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  id: idProp,
  className,
  ...rest
}: SelectProps) {
  const { id, hintId, errorId, describedBy } = useFieldIds(idProp, hint, error);
  const control = (
    <select
      id={id}
      className={cx("ux-select", className)}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      {...rest}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );
  if (!label && !hint && !error) return control;
  return (
    <Field
      label={label}
      htmlFor={id}
      hint={hint}
      error={error}
      hintId={hintId}
      errorId={errorId}
    >
      {control}
    </Field>
  );
}

/* ---------------------------------------------- checkbox, switch, radio */

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

export function Checkbox({
  label,
  description,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <label className={cx("ux-checkbox", className)}>
      <input type="checkbox" className="ux-checkbox-input" {...rest} />
      <span className="ux-choice-text">
        <span>{label}</span>
        {description ? (
          <span className="ux-choice-description">{description}</span>
        ) : null}
      </span>
    </label>
  );
}

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role"> {
  label: string;
  description?: string;
}

export function Switch({ label, description, className, ...rest }: SwitchProps) {
  return (
    <label className={cx("ux-switch", className)}>
      <input
        type="checkbox"
        role="switch"
        className="ux-switch-input"
        {...rest}
      />
      <span className="ux-choice-text">
        <span>{label}</span>
        {description ? (
          <span className="ux-choice-description">{description}</span>
        ) : null}
      </span>
    </label>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: string;
  name?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  orientation?: "column" | "row";
  className?: string;
}

export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  orientation = "column",
  className,
}: RadioGroupProps) {
  const autoName = useId().replace(/:/g, "");
  const groupName = name ?? `ux-radio-${autoName}`;
  return (
    <fieldset
      className={cx(
        "ux-radio-group",
        orientation === "row" && "ux-radio-group--row",
        className,
      )}
    >
      {label ? <legend className="ux-radio-group-legend">{label}</legend> : null}
      {options.map((option) => (
        <label key={option.value} className="ux-radio">
          <input
            type="radio"
            name={groupName}
            value={option.value}
            checked={value === option.value}
            disabled={option.disabled}
            className="ux-radio-input"
            onChange={() => onChange(option.value)}
          />
          <span className="ux-choice-text">
            <span>{option.label}</span>
            {option.description ? (
              <span className="ux-choice-description">{option.description}</span>
            ) : null}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/* ----------------------------------------------------------------- slider */

export interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  className?: string;
}

export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = false,
  formatValue,
  disabled,
  className,
}: SliderProps) {
  const autoId = useId().replace(/:/g, "");
  const id = `ux-slider-${autoId}`;
  const display = formatValue ? formatValue(value) : String(value);
  return (
    <div className={cx("ux-slider", className)}>
      {label || showValue ? (
        <div className="ux-slider-head">
          {label ? (
            <label className="ux-field-label" htmlFor={id}>
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue ? <span className="ux-slider-value">{display}</span> : null}
        </div>
      ) : null}
      <input
        id={id}
        type="range"
        className="ux-slider-input"
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-valuetext={formatValue ? display : undefined}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

/* ------------------------------------------------- badge, avatar, chip */

export interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cx(
        "ux-badge",
        tone !== "neutral" && `ux-badge--${tone}`,
        className,
      )}
    >
      {dot ? <span className="ux-badge-dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 24 | 32 | 40;
  className?: string;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0]?.charAt(0) ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.charAt(0) ?? "") : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, size = 32, className }: AvatarProps) {
  const sizeClass = size === 24 ? "ux-avatar--sm" : size === 40 ? "ux-avatar--lg" : undefined;
  return (
    <span
      className={cx("ux-avatar", sizeClass, className)}
      role="img"
      aria-label={name}
      title={name}
    >
      {src ? <img src={src} alt="" /> : <span aria-hidden="true">{initials(name)}</span>}
    </span>
  );
}

export interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Chip({
  selected = false,
  onClick,
  disabled,
  icon,
  className,
  children,
}: ChipProps) {
  return (
    <button
      type="button"
      className={cx("ux-chip", className)}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
}

export interface KeycapProps {
  className?: string;
  children: ReactNode;
}

export function Keycap({ className, children }: KeycapProps) {
  return <kbd className={cx("ux-keycap", className)}>{children}</kbd>;
}

/* ------------------------------------------------------------ card, stat */

export interface CardProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  children?: ReactNode;
}

export function Card({
  title,
  description,
  action,
  padding = "md",
  className,
  children,
}: CardProps) {
  return (
    <section
      className={cx(
        "ux-card",
        padding !== "md" && `ux-card--padding-${padding}`,
        className,
      )}
    >
      {title || action ? (
        <div className="ux-card-head">
          <div>
            {title ? <h3 className="ux-card-title">{title}</h3> : null}
            {description ? <p className="ux-card-description">{description}</p> : null}
          </div>
          {action ? <div className="ux-card-action">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export interface StatProps {
  label: string;
  value: ReactNode;
  delta?: string | number;
  deltaLabel?: string;
  className?: string;
}

export function Stat({ label, value, delta, deltaLabel, className }: StatProps) {
  const direction =
    typeof delta === "number"
      ? delta > 0
        ? "up"
        : delta < 0
          ? "down"
          : undefined
      : delta?.trim().startsWith("+")
        ? "up"
        : delta?.trim().startsWith("-")
          ? "down"
          : undefined;
  const deltaText =
    typeof delta === "number"
      ? `${delta > 0 ? "+" : ""}${delta}`
      : delta;
  return (
    <div className={cx("ux-stat", className)}>
      <span className="ux-stat-label">{label}</span>
      <span className="ux-stat-value">{value}</span>
      {delta !== undefined || deltaLabel ? (
        <span className="ux-stat-delta">
          {delta !== undefined ? (
            <span
              className={cx(
                "ux-stat-delta-value",
                direction && `ux-stat-delta-value--${direction}`,
              )}
            >
              {deltaText}
            </span>
          ) : null}
          {deltaLabel ? <span>{deltaLabel}</span> : null}
        </span>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ alert */

export interface AlertProps {
  tone?: Tone;
  title: string;
  onClose?: () => void;
  className?: string;
  children?: ReactNode;
}

export function Alert({
  tone = "info",
  title,
  onClose,
  className,
  children,
}: AlertProps) {
  return (
    <div
      className={cx("ux-alert", tone !== "neutral" && `ux-alert--${tone}`, className)}
      role={tone === "danger" || tone === "warning" ? "alert" : "status"}
    >
      <span className="ux-alert-icon">
        <ToneIcon tone={tone} />
      </span>
      <div className="ux-alert-body">
        <p className="ux-alert-title">{title}</p>
        {children ? <div className="ux-alert-text">{children}</div> : null}
      </div>
      {onClose ? (
        <button
          type="button"
          className="ux-alert-close"
          aria-label="Dismiss"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------- tooltip */

export interface TooltipProps {
  label: string;
  position?: "top" | "bottom";
  className?: string;
  children: ReactNode;
}

export function Tooltip({
  label,
  position = "top",
  className,
  children,
}: TooltipProps) {
  const autoId = useId().replace(/:/g, "");
  const id = `ux-tooltip-${autoId}`;
  return (
    <span
      className={cx(
        "ux-tooltip",
        position === "bottom" && "ux-tooltip--bottom",
        className,
      )}
    >
      <span className="ux-tooltip-trigger" tabIndex={0} aria-describedby={id}>
        {children}
      </span>
      <span className="ux-tooltip-bubble" role="tooltip" id={id}>
        {label}
      </span>
    </span>
  );
}

/* ------------------------------------------------------- tabs, accordion */

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  className?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  label = "Tabs",
  className,
}: TabsProps) {
  const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "";
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const activeId = value ?? internal;
  const active = items.find((item) => item.id === activeId) ?? items[0];
  const baseId = useId().replace(/:/g, "");

  function select(id: string) {
    if (value === undefined) setInternal(id);
    onChange?.(id);
  }

  function onKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const enabled = items.filter((item) => !item.disabled);
    if (enabled.length === 0) return;
    const index = enabled.findIndex((item) => item.id === active?.id);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = enabled[(index + step + enabled.length) % enabled.length];
    if (next) {
      select(next.id);
      document.getElementById(`ux-tab-${baseId}-${next.id}`)?.focus();
    }
  }

  return (
    <div className={cx("ux-tabs", className)}>
      <div
        className="ux-tab-list"
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`ux-tab-${baseId}-${item.id}`}
            aria-selected={item.id === active?.id}
            aria-controls={`ux-panel-${baseId}-${item.id}`}
            tabIndex={item.id === active?.id ? 0 : -1}
            disabled={item.disabled}
            className="ux-tab"
            onClick={() => select(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {active ? (
        <div
          role="tabpanel"
          id={`ux-panel-${baseId}-${active.id}`}
          aria-labelledby={`ux-tab-${baseId}-${active.id}`}
          className="ux-tab-panel"
        >
          {active.content}
        </div>
      ) : null}
    </div>
  );
}

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const baseId = useId().replace(/:/g, "");

  function toggle(id: string) {
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((open) => open !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  }

  return (
    <div className={cx("ux-accordion", className)}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        return (
          <div key={item.id} className="ux-accordion-item">
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="ux-accordion-trigger"
                aria-expanded={open}
                aria-controls={`ux-acc-${baseId}-${item.id}`}
                id={`ux-acc-trigger-${baseId}-${item.id}`}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <ChevronDownIcon className="ux-accordion-chevron" />
              </button>
            </h3>
            {open ? (
              <div
                role="region"
                id={`ux-acc-${baseId}-${item.id}`}
                aria-labelledby={`ux-acc-trigger-${baseId}-${item.id}`}
                className="ux-accordion-panel"
              >
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------- modal and drawer */

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: "sm" | "md" | "lg";
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  size = "md",
  footer,
  className,
  children,
}: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId().replace(/:/g, "");
  useEscape(open, onClose);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="ux-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`ux-modal-title-${titleId}`}
        className={cx("ux-modal", size !== "md" && `ux-modal--${size}`, className)}
      >
        <div className="ux-dialog-head">
          <h2 className="ux-dialog-title" id={`ux-modal-title-${titleId}`}>
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="ux-icon-button"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="ux-dialog-body">{children}</div>
        {footer ? <div className="ux-dialog-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  footer,
  className,
  children,
}: DrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId().replace(/:/g, "");
  useEscape(open, onClose);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className="ux-drawer-overlay" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`ux-drawer-title-${titleId}`}
        className={cx("ux-drawer", `ux-drawer--${side}`, className)}
      >
        <div className="ux-dialog-head">
          <h2 className="ux-dialog-title" id={`ux-drawer-title-${titleId}`}>
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="ux-icon-button"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="ux-dialog-body">{children}</div>
        {footer ? <div className="ux-dialog-footer">{footer}</div> : null}
      </div>
    </>
  );
}

/* --------------------------------------------------------------- dropdown */

export interface DropdownItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
}

export interface DropdownMenuProps {
  triggerLabel: string;
  items: DropdownItem[];
  align?: "start" | "end";
  className?: string;
}

export function DropdownMenu({
  triggerLabel,
  items,
  align = "start",
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId().replace(/:/g, "");

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx("ux-dropdown", className)}>
      <button
        ref={triggerRef}
        type="button"
        className="ux-dropdown-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`ux-menu-${menuId}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{triggerLabel}</span>
        <ChevronDownIcon className="ux-dropdown-chevron" />
      </button>
      {open ? (
        <div
          role="menu"
          id={`ux-menu-${menuId}`}
          className={cx(
            "ux-dropdown-menu",
            align === "end" && "ux-dropdown-menu--end",
          )}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className={cx(
                "ux-dropdown-item",
                item.danger && "ux-dropdown-item--danger",
              )}
              onClick={() => {
                setOpen(false);
                item.onSelect();
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ toast */

export interface ToastProps {
  tone?: Tone;
  title: string;
  message?: string;
  onClose?: () => void;
  className?: string;
}

export function Toast({
  tone = "neutral",
  title,
  message,
  onClose,
  className,
}: ToastProps) {
  return (
    <div
      className={cx("ux-toast", tone !== "neutral" && `ux-toast--${tone}`, className)}
      role={tone === "danger" ? "alert" : "status"}
    >
      <span className="ux-toast-icon">
        <ToneIcon tone={tone} />
      </span>
      <div className="ux-toast-body">
        <p className="ux-toast-title">{title}</p>
        {message ? <p className="ux-toast-message">{message}</p> : null}
      </div>
      {onClose ? (
        <button
          type="button"
          className="ux-toast-close"
          aria-label="Dismiss"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  );
}

export interface ToastItem {
  id: string;
  tone?: Tone;
  title: string;
  message?: string;
}

export interface ToastStackProps {
  toasts?: ToastItem[];
  onClose?: (id: string) => void;
  className?: string;
  children?: ReactNode;
}

export function ToastStack({
  toasts,
  onClose,
  className,
  children,
}: ToastStackProps) {
  return (
    <div className={cx("ux-toast-stack", className)} aria-live="polite">
      {toasts
        ? toasts.map((toast) => (
            <Toast
              key={toast.id}
              tone={toast.tone}
              title={toast.title}
              message={toast.message}
              onClose={onClose ? () => onClose(toast.id) : undefined}
            />
          ))
        : children}
    </div>
  );
}

/* ------------------------------------------------------------------ table */

export interface TableColumn {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  width?: string | number;
}

export interface TableProps {
  columns: TableColumn[];
  rows: Array<Record<string, ReactNode>>;
  caption?: string;
  emptyMessage?: string;
  className?: string;
}

export function Table({
  columns,
  rows,
  caption,
  emptyMessage = "No rows to show.",
  className,
}: TableProps) {
  return (
    <div className={cx("ux-table-wrap", className)}>
      <table className="ux-table">
        {caption ? <caption className="ux-table-caption">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                style={column.width ? { width: column.width } : undefined}
                className={
                  column.align && column.align !== "left"
                    ? `ux-align-${column.align}`
                    : undefined
                }
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="ux-table-empty">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={
                      column.align && column.align !== "left"
                        ? `ux-align-${column.align}`
                        : undefined
                    }
                  >
                    {row[column.key] ?? null}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------------------- pagination, breadcrumb */

export interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
  className?: string;
}

function pageList(page: number, pages: number): Array<number | "ellipsis"> {
  if (pages <= 7) {
    return Array.from({ length: pages }, (_, index) => index + 1);
  }
  const wanted = new Set([1, 2, page - 1, page, page + 1, pages - 1, pages]);
  const sorted = [...wanted]
    .filter((value) => value >= 1 && value <= pages)
    .sort((a, b) => a - b);
  const result: Array<number | "ellipsis"> = [];
  let previous = 0;
  for (const value of sorted) {
    if (previous && value - previous > 1) result.push("ellipsis");
    result.push(value);
    previous = value;
  }
  return result;
}

export function Pagination({ page, pages, onChange, className }: PaginationProps) {
  if (pages < 1) return null;
  const current = Math.min(Math.max(page, 1), pages);
  return (
    <nav aria-label="Pagination" className={cx("ux-pagination", className)}>
      <button
        type="button"
        className="ux-pagination-button"
        aria-label="Previous page"
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
      >
        <ChevronLeftIcon />
      </button>
      {pageList(current, pages).map((entry, index) =>
        entry === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="ux-pagination-ellipsis" aria-hidden="true">
            ...
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            className="ux-pagination-button"
            aria-label={`Page ${entry}`}
            aria-current={entry === current ? "page" : undefined}
            onClick={() => onChange(entry)}
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        className="ux-pagination-button"
        aria-label="Next page"
        disabled={current >= pages}
        onClick={() => onChange(current + 1)}
      >
        <ChevronRightIcon />
      </button>
    </nav>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cx("ux-breadcrumb", className)}>
      <ol className="ux-breadcrumb-list">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="ux-breadcrumb-item">
              {index > 0 ? (
                <span className="ux-breadcrumb-separator" aria-hidden="true">
                  <ChevronRightIcon />
                </span>
              ) : null}
              {last || (!item.href && !item.onClick) ? (
                <span
                  className="ux-breadcrumb-current"
                  aria-current={last ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <a className="ux-breadcrumb-link" href={item.href} onClick={item.onClick}>
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  className="ux-breadcrumb-link"
                  onClick={item.onClick}
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------------------------------------- progress, skeleton, divider */

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  className,
}: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? Math.round((clamped / max) * 100) : 0;
  return (
    <div className={cx("ux-progress", className)}>
      {label || showValue ? (
        <div className="ux-progress-head">
          {label ? <span>{label}</span> : <span />}
          {showValue ? <span className="ux-progress-value">{percent}%</span> : null}
        </div>
      ) : null}
      <div
        className="ux-progress-track"
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clamped}
      >
        <div className="ux-progress-bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  className?: string;
  style?: CSSProperties;
}

export function Skeleton({
  width = "100%",
  height = 16,
  radius,
  className,
  style,
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("ux-skeleton", className)}
      style={{ width, height, borderRadius: radius, ...style }}
    />
  );
}

export interface DividerProps {
  label?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Divider({
  label,
  orientation = "horizontal",
  className,
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cx("ux-divider", "ux-divider--vertical", className)}
      />
    );
  }
  return (
    <div
      role="separator"
      className={cx("ux-divider", !label && "ux-divider--plain", className)}
    >
      {label ? <span>{label}</span> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- spinner */

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

export function Spinner({ size = "sm", label, className }: SpinnerProps) {
  return (
    <span
      role="status"
      className={cx("ux-spinner", size !== "sm" && `ux-spinner--${size}`, className)}
    >
      <span className="ux-spinner-ring" aria-hidden="true" />
      {label ? <span>{label}</span> : <span className="ux-sr-only">Loading</span>}
    </span>
  );
}
