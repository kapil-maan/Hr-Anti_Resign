import { request } from './client.js';
const encoded = value => encodeURIComponent(value);
/** All HTTP routes and request methods live in this module. */
export const hrApi = {
  overview: () => request('/overview'),
  askPolicy: body => request('/ask', 'POST', body),
  submitGrievance: body => request('/grievances', 'POST', body),
  trackGrievance: id => request('/track/' + encoded(id)),
  updateGrievance: (id, body) => request('/grievances/' + encoded(id), 'PATCH', body),
  submitFeedback: body => request('/feedback', 'POST', body),
  explainTeam: team => request('/insight/' + encoded(team)),
  updateProfile: (id, body) => request('/employees/' + encoded(id), 'PATCH', body),
  createAction: body => request('/actions', 'POST', body),
  updateAction: (id, body) => request('/actions/' + encoded(id), 'PATCH', body)
};
