import { Page } from '@playwright/test'

function json(route: any, body: unknown, status = 200) {
  return route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify(body),
  })
}

export async function mockApi(page: Page) {
  await page.route('**/api/**', async (route) => {
    const request = route.request()
    const method = request.method()
    const url = new URL(request.url())
    const pathname = url.pathname

    if (method === 'GET' && pathname.endsWith('/api/scheduler-status/')) {
      return json(route, { is_running: false, type: null, start_time: null })
    }

    if (method === 'GET') {
      if (pathname.endsWith('/api/export-timetable/')) {
        return route.fulfill({
          status: 200,
          contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          body: 'mock-excel',
        })
      }
      if (pathname.endsWith('/api/export-synergy/')) {
        return route.fulfill({
          status: 200,
          contentType: 'text/csv',
          body: 'section,day,time\nA,Mon,09:00-10:00',
        })
      }
      return json(route, [])
    }

    if (method === 'POST') {
      if (pathname.endsWith('/api/run-schedule/') || pathname.endsWith('/api/run-electives/')) {
        return json(route, { status: 'started' })
      }
      if (pathname.endsWith('/api/clear-all/')) {
        return json(route, { status: 'ok' })
      }
      if (pathname.endsWith('/api/upload-teachers/')) {
        return json(route, { teachers_created: 2, preferences_created: 5 })
      }
      if (pathname.endsWith('/api/assign-teachers/')) {
        return json(route, { status: 'ok', assigned: 3, total_slots: 3, unassigned: 0 })
      }
      return json(route, { status: 'ok' })
    }

    return route.continue()
  })
}