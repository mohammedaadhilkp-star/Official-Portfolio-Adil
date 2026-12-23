const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '{': '&#123;', '}': '&#125;' };
const escape = value => value.replace(/[&<>"'{}]/g, c => entities[c]);

// Inline styles and presentation tables keep the notification readable in mail clients.
module.exports = function leadEmail(lead, audit, saved) {
  const title = audit ? 'Free business audit request' : 'New project enquiry';
  const label = audit ? 'Business goals' : 'Project details';
  const details = [
    ['Name', lead.name], ['Email', lead.email],
    ...(audit ? [['Business', lead.company], ['Website', lead.website]] : [
      ['Service', lead.service || lead.interest], ['Budget', lead.budget || 'Unspecified'],
      ['Company', lead.company], ['Phone', lead.phone]
    ])
  ].filter(([, value]) => value);
  const date = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit'
  }) + ' IST';
  const warning = 'Brevo contact sync failed. Save this lead manually.';
  const recipient = encodeURIComponent(lead.email).replace('%40', '@');
  const reply = 'mailto:' + recipient + '?subject=' + encodeURIComponent(audit ? 'Your business audit' : 'Your project enquiry');
  const rows = details.slice(1).map(([key, value]) => {
    const text = escape(value);
    const content = key === 'Email' ? '<a style="color:#1454ce" href="' + reply + '">' + text + '</a>' : text;
    return `<tr>
      <td width="28%" valign="top" style="padding:12px 8px 12px 0;border-bottom:1px solid #e9e9e6;color:#66666b;font-size:14px">${key}</td>
      <td style="padding:12px 0;border-bottom:1px solid #e9e9e6;overflow-wrap:anywhere;word-break:break-word;font-size:15px">${content}</td>
    </tr>`;
  }).join('');
  return {
    subject: title + ' — ' + lead.name,
    textContent: [
      ...(saved ? [] : [warning, '']), ...details.map(pair => pair.join(': ')),
      '', label + ':', lead.message, '', date
    ].join('\n'),
    htmlContent: `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title></head>
<body style="margin:0;background:#f5f2ec;font:16px/1.5 Arial,sans-serif;color:#181818">
<div style="display:none;max-height:0;overflow:hidden">${escape(lead.name)} · ${escape(audit ? lead.company : lead.service || lead.interest)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f5f2ec"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;table-layout:fixed;text-align:left;border-radius:22px;font-family:Arial,sans-serif">
<tr><td bgcolor="#181818" style="padding:24px 26px 28px;color:#fff;border-radius:22px 22px 0 0">
<div style="font-size:20px;letter-spacing:-1px"><span style="color:#6295ff">●</span> adilKP</div>
<h1 style="font-size:29px;line-height:1.15;letter-spacing:-1px;margin:28px 0 8px">${title}</h1>
<div style="color:#ccc;font-size:13px">${date}</div></td></tr>
<tr><td style="padding:26px;overflow-wrap:anywhere;word-break:break-word">
${saved ? '' : '<p style="background:#fff1cf;color:#784500;padding:12px;margin:0 0 18px">' + warning + '</p>'}
<h2 style="font-size:23px;letter-spacing:-.6px;margin:0 0 6px">${escape(lead.name)}</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;line-height:1.5">${rows}</table>
<div style="background:#f6f5f2;border-radius:14px;padding:18px;margin:24px 0">
<div style="font-size:12px;color:#58585f;font-weight:bold;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">${label}</div>
<div style="line-height:1.6;font-size:16px">${escape(lead.message).replace(/\r?\n/g, '<br>')}</div></div>
<a href="${reply}" style="background:#185be1;color:white;text-decoration:none;display:block;text-align:center;padding:15px 8px;border-radius:11px;font-size:16px;font-weight:bold">Reply by email &rarr;</a>
</td></tr></table>
<div style="margin-top:16px;color:#676763;font-size:12px">adilKP &nbsp;·&nbsp; Portfolio enquiries</div>
</td></tr></table></body></html>`
  };
};
