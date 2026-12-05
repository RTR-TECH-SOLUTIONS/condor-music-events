// Datele ocupate, scrise de formație. Pe site clientul vede doar „Liberă” / „Ocupată”, fără detalii.
// Demo: listă fixă + ce bifează formația în /admin (păstrat în browser, localStorage).
// TODO(real): sursa recomandată e un Google Calendar al formației, partajat public „doar liber / ocupat”:
// membrii trec nunta în calendarul din telefon, iar site-ul citește doar intervalele ocupate (API freeBusy).
// Alternativ: PocketBase pe VPS sau un Google Sheet cu o coloană de date.

export const busyDates: string[] = [
  // decembrie 2026
  '2026-12-05', '2026-12-12', '2026-12-19', '2026-12-20', '2026-12-26', '2026-12-31',
  // ianuarie – aprilie 2027
  '2027-01-09', '2027-01-16', '2027-01-23', '2027-02-13', '2027-02-14', '2027-02-20', '2027-03-06',
  '2027-04-03', '2027-04-24',
  // mai – octombrie 2027 (sezonul de nunți)
  '2027-05-08', '2027-05-09', '2027-05-15', '2027-05-22', '2027-05-23', '2027-05-29',
  '2027-06-05', '2027-06-06', '2027-06-12', '2027-06-13', '2027-06-19', '2027-06-20', '2027-06-27',
  '2027-07-03', '2027-07-04', '2027-07-10', '2027-07-11', '2027-07-17', '2027-07-25', '2027-07-31',
  '2027-08-01', '2027-08-07', '2027-08-08', '2027-08-14', '2027-08-15', '2027-08-21', '2027-08-28', '2027-08-29',
  '2027-09-04', '2027-09-05', '2027-09-11', '2027-09-12', '2027-09-18', '2027-09-19', '2027-09-25',
  '2027-10-02', '2027-10-03', '2027-10-09', '2027-10-16', '2027-10-17', '2027-10-23',
  '2027-11-06', '2027-11-13', '2027-11-20',
  '2027-12-31',
];
