(() => {
  'use strict';

  const copy = {
    employeeOfTheMonth: 'Vote du collaborateur du mois',
    monthlyWinners: 'Collaborateurs distingués',
  };

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translated = copy[element.dataset.i18n];
    if (translated) element.textContent = translated;
  });
})();
