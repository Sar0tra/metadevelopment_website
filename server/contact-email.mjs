const HTML_ENTITIES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}
const escapeHtml = value => value.replace(/[&<>"']/g, character => HTML_ENTITIES[character])

export function contactEmail({name, email, projectType, message}) {
    const details = [['Jméno', name], ['E-mail', email], ['Typ projektu', projectType]]
    const rows = details.map(([label, value]) => `
        <tr><th scope="row" align="left" style="padding:6px 12px 6px 0;color:#575047">${label}</th>
            <td style="padding:6px 0;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`).join('')

    return {
        from: 'META-DevHouse – Webový formulář <form@notify.metadevhouse.cz>',
        to: ['info@metadevhouse.cz'],
        reply_to: email,
        subject: 'Nová poptávka – META-DevHouse',
        text: ['Nová poptávka – META-DevHouse', '', ...details.map(([label, value]) => `${label}: ${value}`), '', 'Zpráva', message].join('\n'),
        html: `<!doctype html>
<html lang="cs">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nová poptávka</title></head>
<body style="margin:0;background:#f4efe4;font-family:Arial,sans-serif;color:#141210">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:20px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fffdf7">
<tr><td style="padding:22px;border-top:4px solid #d7ff3f;background:#0b0a08;color:#d7ff3f;font-weight:bold">META-DevHouse</td></tr>
<tr><td style="padding:22px">
<h1 style="margin:0 0 16px;font:normal 30px Georgia,serif">Nová poptávka</h1>
<table cellspacing="0" cellpadding="0" style="font-size:15px;line-height:1.5">${rows}</table>
<h2 style="margin:24px 0 8px;font-size:16px">Zpráva</h2>
<p style="margin:0;padding:16px;background:#f4efe4;line-height:1.6;overflow-wrap:anywhere">${escapeHtml(message).replace(/\n/g, '<br>')}</p>
</td></tr></table>
</td></tr></table>
</body></html>`,
    }
}
