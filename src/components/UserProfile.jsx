import { useEffect, useReducer } from 'react'

const initialState = {
  status: 'idle', // idle | loading | resolved | rejected
  data: null,
  error: null,
}

const allowedTransitions = {
  idle: ['FETCH_INIT'],
  loading: ['FETCH_SUCCESS', 'FETCH_FAILURE'],
  resolved: ['FETCH_INIT'],
  rejected: ['FETCH_INIT'],
}

function reducer(state, action) {
  const canTransition = allowedTransitions[state.status]?.includes(action.type)
  if (!canTransition) {
    return state
  }

  switch (action.type) {
    case 'FETCH_INIT':
      return { status: 'loading', data: null, error: null }
    case 'FETCH_SUCCESS':
      return { status: 'resolved', data: action.payload, error: null }
    case 'FETCH_FAILURE':
      return { status: 'rejected', data: null, error: action.payload }
    default:
      return state
  }
}

const fakeFetchUser = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        resolve({ name: 'Ada Lovelace', role: 'Mathematician' })
      } else {
        reject(new Error('Network error'))
      }
    }, 600)
  })

export default function UserProfile() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'FETCH_INIT' })
    fakeFetchUser()
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((err) => dispatch({ type: 'FETCH_FAILURE', payload: err.message }))
  }, [])

  return (
    <section className="card">
      <h3>Exercise 1.1 — useReducer FSM</h3>
      {state.status === 'loading' && <p>Loading user…</p>}
      {state.status === 'resolved' && (
        <div>
          <p>
            <strong>Name:</strong> {state.data?.name}
          </p>
          <p>
            <strong>Role:</strong> {state.data?.role}
          </p>
        </div>
      )}
      {state.status === 'rejected' && (
        <p className="error">Oops: {state.error}</p>
      )}
      <p className="meta">Current state: {state.status}</p>
    </section>
  )
}

