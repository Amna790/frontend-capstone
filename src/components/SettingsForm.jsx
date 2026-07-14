import { useState } from 'react'
import {
  hasValidationErrors,
  validateEmail,
  validateName,
  validateSettings,
} from '../utils/validation'
import './SettingsForm.css'

export const DEFAULT_SETTINGS = {
  displayName: '',
  email: '',
  theme: 'system',
  notifications: true,
}

function loadSettings(storageKey, defaultSettings) {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings
  } catch {
    return defaultSettings
  }
}

function SettingsForm({
  storageKey = 'app-settings',
  defaultSettings = DEFAULT_SETTINGS,
  onSave,
  className = '',
  title = 'Settings',
  description = 'Manage your account preferences',
}) {
  const [settings, setSettings] = useState(() =>
    loadSettings(storageKey, defaultSettings),
  )
  const [errors, setErrors] = useState({ displayName: null, email: null })
  const [saved, setSaved] = useState(false)

  function clearFieldError(name) {
    setErrors((prev) => ({ ...prev, [name]: null }))
    setSaved(false)
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (name === 'displayName' || name === 'email') {
      clearFieldError(name)
    } else {
      setSaved(false)
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target
    if (name === 'displayName') {
      setErrors((prev) => ({ ...prev, displayName: validateName(value) }))
    }
    if (name === 'email') {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateSettings(settings)
    setErrors(nextErrors)

    if (hasValidationErrors(nextErrors)) {
      setSaved(false)
      return
    }

    localStorage.setItem(storageKey, JSON.stringify(settings))
    onSave?.(settings)
    setSaved(true)
  }

  function handleReset() {
    setSettings(defaultSettings)
    setErrors({ displayName: null, email: null })
    localStorage.removeItem(storageKey)
    setSaved(false)
  }

  const formClassName = ['settings-form', className].filter(Boolean).join(' ')

  return (
    <form className={formClassName} onSubmit={handleSubmit} noValidate>
      <div className="settings-form__header">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      <div className="settings-form__field">
        <label htmlFor="displayName">
          Display name <span className="settings-form__required">(required)</span>
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          value={settings.displayName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your name"
          aria-required="true"
          aria-invalid={errors.displayName ? 'true' : 'false'}
          aria-describedby={
            errors.displayName ? 'displayName-error' : undefined
          }
          autoComplete="name"
        />
        {errors.displayName && (
          <p
            id="displayName-error"
            className="settings-form__error"
            role="alert"
          >
            {errors.displayName}
          </p>
        )}
      </div>

      <div className="settings-form__field">
        <label htmlFor="email">
          Email <span className="settings-form__required">(required)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={settings.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          aria-required="true"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          autoComplete="email"
        />
        {errors.email && (
          <p id="email-error" className="settings-form__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="settings-form__field">
        <label htmlFor="theme">Theme</label>
        <select
          id="theme"
          name="theme"
          value={settings.theme}
          onChange={handleChange}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="settings-form__field settings-form__field--checkbox">
        <label htmlFor="notifications">
          <input
            id="notifications"
            name="notifications"
            type="checkbox"
            checked={settings.notifications}
            onChange={handleChange}
          />
          Email notifications
        </label>
      </div>

      <div className="settings-form__actions">
        <button
          type="submit"
          className="settings-form__button settings-form__button--primary"
        >
          Save settings
        </button>
        <button
          type="button"
          className="settings-form__button settings-form__button--secondary"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      {saved && (
        <p className="settings-form__status" role="status">
          Settings saved successfully.
        </p>
      )}
    </form>
  )
}

export default SettingsForm
