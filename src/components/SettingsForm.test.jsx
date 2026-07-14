import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import SettingsForm, { DEFAULT_SETTINGS } from './SettingsForm'

const STORAGE_KEY = 'app-settings'

function getDisplayNameInput() {
  return screen.getByRole('textbox', { name: /display name/i })
}

function getEmailInput() {
  return screen.getByRole('textbox', { name: /^email \(required\)$/i })
}

function renderForm(props = {}) {
  return render(<SettingsForm storageKey={STORAGE_KEY} {...props} />)
}

describe('SettingsForm', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('renders accessible labels for required fields', () => {
    renderForm()

    expect(getDisplayNameInput()).toBeInTheDocument()
    expect(getEmailInput()).toBeInTheDocument()
    expect(getDisplayNameInput()).toHaveAttribute('aria-required', 'true')
    expect(getEmailInput()).toHaveAttribute('aria-required', 'true')
  })

  it('shows validation errors on submit when fields are invalid', async () => {
    const user = userEvent.setup()
    renderForm()

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(await screen.findByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
    expect(getDisplayNameInput()).toHaveAttribute('aria-invalid', 'true')
    expect(getEmailInput()).toHaveAttribute('aria-invalid', 'true')
    expect(getEmailInput()).toHaveAttribute('aria-describedby', 'email-error')
  })

  it('shows field error on blur', async () => {
    const user = userEvent.setup()
    renderForm()

    await user.click(getEmailInput())
    await user.tab()

    expect(await screen.findByText('Email is required')).toBeInTheDocument()
  })

  it('clears a field error when the user edits the field', async () => {
    const user = userEvent.setup()
    renderForm()

    await user.click(screen.getByRole('button', { name: /save settings/i }))
    expect(await screen.findByText('Name is required')).toBeInTheDocument()

    await user.type(getDisplayNameInput(), 'Jane')
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
  })

  it('saves valid settings to local storage and shows success message', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    renderForm({ onSave })

    await user.type(getDisplayNameInput(), 'Jane Doe')
    await user.type(getEmailInput(), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Settings saved successfully.',
    )
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toMatchObject({
      displayName: 'Jane Doe',
      email: 'jane@example.com',
    })
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        displayName: 'Jane Doe',
        email: 'jane@example.com',
      }),
    )
  })

  it('loads saved settings from local storage on mount', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        displayName: 'Stored User',
        email: 'stored@example.com',
        theme: 'dark',
        notifications: false,
      }),
    )

    renderForm()

    expect(getDisplayNameInput()).toHaveValue('Stored User')
    expect(getEmailInput()).toHaveValue('stored@example.com')
    expect(screen.getByLabelText(/^theme$/i)).toHaveValue('dark')
    expect(screen.getByLabelText(/email notifications/i)).not.toBeChecked()
  })

  it('resets the form and clears local storage', async () => {
    const user = userEvent.setup()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        displayName: 'Stored User',
        email: 'stored@example.com',
      }),
    )

    renderForm()
    await user.click(screen.getByRole('button', { name: /^reset$/i }))

    await waitFor(() => {
      expect(getDisplayNameInput()).toHaveValue('')
      expect(getEmailInput()).toHaveValue('')
    })
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
    expect(screen.getByLabelText(/^theme$/i)).toHaveValue(DEFAULT_SETTINGS.theme)
  })

  it('supports a custom storage key for reuse', async () => {
    const user = userEvent.setup()
    renderForm({ storageKey: 'profile-settings' })

    await user.type(getDisplayNameInput(), 'Custom User')
    await user.type(getEmailInput(), 'custom@example.com')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(localStorage.getItem('profile-settings')).not.toBeNull()
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
