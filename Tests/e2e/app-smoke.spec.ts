import { expect, test } from '@playwright/test'
import { mockApi } from './helpers/mockApi'

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.setViewportSize({ width: 1440, height: 900 })
})

test('loads app shell and planner page', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('Timetable Scheduler')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Subject Planner' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Clear All Data' })).toBeVisible()
})

test('navigates through main pages from sidebar', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Schedule' }).first().click()
  await expect(page).toHaveURL(/\/schedule$/)
  await expect(page.getByRole('heading', { name: 'Schedule Management' })).toBeVisible()

  await page.getByRole('link', { name: 'Timetable' }).first().click()
  await expect(page).toHaveURL(/\/timetable$/)
  await expect(page.getByRole('heading', { name: 'Timetable Viewer' })).toBeVisible()

  await page.getByRole('link', { name: 'Export' }).first().click()
  await expect(page).toHaveURL(/\/export$/)
  await expect(page.getByRole('heading', { name: 'Export Data' })).toBeVisible()

  await page.getByRole('link', { name: 'Settings' }).first().click()
  await expect(page).toHaveURL(/\/settings$/)
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
})

test('opens command palette and navigates with command', async ({ page }) => {
  await page.goto('/')

  await page.keyboard.press('Control+k')
  await expect(page.getByRole('heading', { name: 'Command Palette' })).toBeVisible()

  await page.getByPlaceholder('Type a command… (e.g., Go to Planner)').fill('Go to Export')
  await page.getByRole('button', { name: 'Go to Export' }).click()

  await expect(page).toHaveURL(/\/export$/)
  await expect(page.getByRole('heading', { name: 'Export Data' })).toBeVisible()
})

test('runs schedule action on schedule page', async ({ page }) => {
  await page.goto('/schedule')

  await expect(page.getByRole('heading', { name: 'Schedule Management' })).toBeVisible()
  await page.getByRole('button', { name: 'Run Scheduler' }).click()
  await expect(page.getByText('Schedule generation started in background')).toBeVisible()
})