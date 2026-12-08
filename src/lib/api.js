/* All backend calls live here. Screens never call fetch directly.
   Set VITE_USE_MOCK=false and VITE_API_BASE to go live.
   Endpoints:
   GET  /summary            -> {summary}
   GET  /cases              -> [{id,client,community,cat,issue,stage,status,tone,progress,timeline:[{t,d}]}]
   GET  /actions            -> [{id,label,caseId,progress,late}]
   POST /cases/:id/followup-draft {lang} -> {text}
   POST /cases/:id/followups {text}      -> {ok:true}
   POST /assistant/ask {question}        -> {answer}
   POST /sync {op}  (header Idempotency-Key: the server must ignore a key it has already applied) */
export const CONFIG = {
  API_BASE: import.meta.env.VITE_API_BASE || '/api/v1',
  USE_MOCK: import.meta.env.VITE_USE_MOCK !== 'false',
}
let token = null
export const setToken = (t) => { token = t } // e.g. the Supabase access token

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function request(path, { method = 'GET', json, headers = {} } = {}) {
  const res = await fetch(CONFIG.API_BASE + path, {
    method,
    headers: { ...(json ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}), ...headers },
    body: json ? JSON.stringify(json) : undefined,
  })
  if (!res.ok) throw new Error('Request failed (' + res.status + ')')
  return res.json()
}

const MOCK = {
  summary: 'Start with Mwangi family: the registrar needs a certified survey map by Friday. Then call Grace Wanjiru, who has not been contacted for 30 days.',
  cases: [
    { id: 'NM-101', client: 'Mwangi family', community: 'Kilifi', cat: 'Land', issue: 'Land title dispute', stage: 'Survey map requested', status: 'Needs action', tone: 'b', progress: 75,
      timeline: [{ t: 'Registrar asked for certified survey map', d: '2 hours ago' }, { t: 'Objection filed with land office', d: '28 Nov' }, { t: 'Case opened at community meeting', d: '12 Oct' }] },
    { id: 'NM-104', client: 'Grace Wanjiru', community: 'Nakuru', cat: 'Inheritance', issue: 'Inheritance claim', stage: 'Awaiting client reply', status: 'Needs action', tone: 'w', progress: 30,
      timeline: [{ t: 'No contact for 30 days', d: 'Today' }, { t: 'Hearing notice received', d: 'Tue' }] },
    { id: 'NM-102', client: 'Hawa Said', community: 'Riverside', cat: 'Water', issue: 'Water access rights', stage: 'Evidence gathering', status: 'In progress', tone: '', progress: 50,
      timeline: [{ t: 'Asked about court fee waiver', d: 'Mon' }, { t: 'Water committee statement recorded', d: '30 Nov' }] },
    { id: 'NM-103', client: 'Peter Odhiambo', community: 'Kisumu', cat: 'Birth registration', issue: 'Birth registration', stage: 'Documents submitted', status: 'Submitted', tone: '', progress: 90,
      timeline: [{ t: 'Application lodged at civil registry', d: '3 Dec' }] },
    { id: 'NM-105', client: 'Riverside Co-op', community: 'Riverside', cat: 'Land', issue: 'Community land rights', stage: 'Hearing scheduled', status: 'Ready to file', tone: 'ok', progress: 100,
      timeline: [{ t: 'All forms complete', d: '1 Dec' }] },
  ],
  actions: [
    { id: 'a1', label: 'Send survey map request', caseId: 'NM-101', progress: 75, late: true },
    { id: 'a3', label: 'Call Grace Wanjiru', caseId: 'NM-104', progress: 30, late: true },
    { id: 'a2', label: 'Reply on court fees', caseId: 'NM-102', progress: 70 },
    { id: 'a4', label: 'Confirm hearing notice', caseId: 'NM-105', progress: 50 },
  ],
}

export const api = {
  summary: async () => (CONFIG.USE_MOCK ? (await wait(400), MOCK.summary) : (await request('/summary')).summary),
  cases: async () => (CONFIG.USE_MOCK ? MOCK.cases : request('/cases')),
  actions: async () => (CONFIG.USE_MOCK ? MOCK.actions : request('/actions')),
  draft: async (id) => {
    if (!CONFIG.USE_MOCK) return (await request(`/cases/${id}/followup-draft`, { method: 'POST', json: { lang: 'en' } })).text
    await wait(900)
    return 'Dear client,\n\nThank you for your patience. We have asked the relevant office for the next steps and will update you by Friday.\n\nKind regards,\nAmina Okafor, Community Paralegal'
  },
  saveFollowup: async (id, text) => (CONFIG.USE_MOCK ? (await wait(300), { ok: true }) : request(`/cases/${id}/followups`, { method: 'POST', json: { text } })),
  ask: async (question) => (CONFIG.USE_MOCK
    ? (await wait(900), 'Mwangi family is the most urgent: the registrar needs a certified survey map by Friday. The family keeps an older map at the chief’s office, so a visit there would resolve it.')
    : (await request('/assistant/ask', { method: 'POST', json: { question } })).answer),
  // Used by the offline queue. The Idempotency-Key lets the server ignore duplicates.
  sync: async (op) => (CONFIG.USE_MOCK ? (await wait(500), { ok: true }) : request('/sync', { method: 'POST', json: { op }, headers: { 'Idempotency-Key': op.id } })),
}
