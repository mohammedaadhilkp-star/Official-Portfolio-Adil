// Older browsers don't enforce exclusive groups for named details.
if (!('name' in document.createElement('details'))) {
  document.querySelectorAll('.faq-cards').forEach(group => {
    group.addEventListener('toggle', ({ target }) => {
      if (!target.open || target.parentElement !== group) return;
      group.querySelectorAll('details[open]').forEach(item => {
        if (item !== target) item.open = false;
      });
    }, true);
  });
}
