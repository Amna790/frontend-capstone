import { useState } from 'react'
import './SettingsForm.css'

const DEFAULT_SETTINGS = {
  displayName: '',
  email: '',
  theme: 'system',
  notifications: true,
}

function loadSettings() {
  try {
    const saved = localStorage.getItem('app-settings')
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

function SettingsForm() {
  const [settings, setSettings] = useState(loadSettings)
  const [saved, setSaved] = useState(false)

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSaved(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    localStorage.setItem('app-settings', JSON.stringify(settings))
    setSaved(true)
  }

  function handleReset() {
    setSettings(DEFAULT_SETTINGS)
    localStorage.removeItem('app-settings')
    setSaved(false)
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit}>
      <div className="settings-form__header">
        <h2>Settings</h2>
        <p>Manage your account preferences</p>
      </div>

      <div className="settings-form__field">
        <label htmlFor="displayName">Display name</label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          value={settings.displayName}
          onChange={handleChange}
          placeholder="Your name"
        />
      </div>

      <div className="settings-form__field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={settings.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />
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
        <button type="submit" className="settings-form__button settings-form__button--primary">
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
