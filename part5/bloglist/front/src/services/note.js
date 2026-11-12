let state = { note: null, type: null }
const listeners = new Set()
let timeoutId = null

export const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l) 
}
export const getSnapshot = () => state

const notify = () => {
  for (let listener of listeners) {
    listener()
  }
}

export const makeNote = (n, t, timeout) => {
  clearTimeout(timeoutId)
  state = {note: n, type: t}
  console.log(`makeNote running `, state.note)
  notify()
  timeoutId = setTimeout(() => { 
      state = {note: null, type: null}
      notify()
    }, timeout)
}

export default makeNote