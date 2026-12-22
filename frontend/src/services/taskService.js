const API_URL = '/api/tasks'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    let message = `Request failed (${response.status})`

    try {
      const error = await response.json()
      message = error.message || message
    } catch {
      // Keep the default HTTP error message.
    }

    throw new Error(message)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function getTasks() {
  return request(API_URL)
}

export function createTask(task) {
  return request(API_URL, {
    method: 'POST',
    body: JSON.stringify(task),
  })
}

export function updateTask(id, task) {
  return request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  })
}

export function deleteTask(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}
